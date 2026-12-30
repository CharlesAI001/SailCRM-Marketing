import http from 'node:http';
import { isIP } from 'node:net';
import { DatabaseSync } from 'node:sqlite';
import { createHmac, randomUUID } from 'node:crypto';
import nodemailer from 'nodemailer';
import { chmodSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { cleanText, FIELD_LIMITS, validateContactPayload } from './schema.mjs';

const dbPath = process.env.CONTACT_DB_PATH || './data/contact.sqlite';
const secret = process.env.CONTACT_HASH_SECRET;
if (!secret || secret.length < 16 || secret.startsWith('replace-with-'))
  throw new Error('CONTACT_HASH_SECRET must be a non-placeholder secret of at least 16 characters');
process.umask(0o077);
mkdirSync(dirname(dbPath), { recursive: true, mode: 0o700 });
const db = new DatabaseSync(dbPath);
chmodSync(dbPath, 0o600);
db.exec(`PRAGMA journal_mode=WAL; PRAGMA busy_timeout=5000;
CREATE TABLE IF NOT EXISTS submissions(id TEXT PRIMARY KEY, created_at TEXT NOT NULL, consented_at TEXT NOT NULL, contact_type TEXT NOT NULL, contact_value TEXT NOT NULL, email TEXT, wechat TEXT, name TEXT, company TEXT, team_size TEXT, topics TEXT, message TEXT, privacy_version TEXT NOT NULL, source TEXT NOT NULL, campaign TEXT, status TEXT NOT NULL DEFAULT 'new');
CREATE TABLE IF NOT EXISTS requests(key TEXT PRIMARY KEY, signature TEXT NOT NULL, submission_id TEXT NOT NULL, created_at TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS notifications(id TEXT PRIMARY KEY, submission_id TEXT NOT NULL, attempts INTEGER NOT NULL DEFAULT 0, next_at TEXT NOT NULL, sent_at TEXT, last_error TEXT);`);
const submissionColumns = new Set(
  db
    .prepare('PRAGMA table_info(submissions)')
    .all()
    .map((column) => column.name),
);
if (
  !submissionColumns.has('consented_at') ||
  !submissionColumns.has('email') ||
  !submissionColumns.has('wechat') ||
  !submissionColumns.has('team_size') ||
  !submissionColumns.has('topics')
) {
  db.exec('BEGIN IMMEDIATE');
  try {
    if (!submissionColumns.has('consented_at')) {
      db.exec('ALTER TABLE submissions ADD COLUMN consented_at TEXT');
      db.exec('UPDATE submissions SET consented_at=created_at WHERE consented_at IS NULL');
    }
    if (!submissionColumns.has('email')) {
      db.exec('ALTER TABLE submissions ADD COLUMN email TEXT');
    }
    if (!submissionColumns.has('wechat')) {
      db.exec('ALTER TABLE submissions ADD COLUMN wechat TEXT');
    }
    if (!submissionColumns.has('team_size')) {
      db.exec('ALTER TABLE submissions ADD COLUMN team_size TEXT');
    }
    if (!submissionColumns.has('topics')) {
      db.exec('ALTER TABLE submissions ADD COLUMN topics TEXT');
    }
    db.exec('COMMIT');
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }
}
const retentionDays = Number(process.env.CONTACT_RETENTION_DAYS || 180);
if (!Number.isInteger(retentionDays) || retentionDays <= 0)
  throw new Error('CONTACT_RETENTION_DAYS must be a positive integer');
const maxBytes = 16384;
function json(res, code, data, extra = {}) {
  res.writeHead(code, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    ...extra,
  });
  res.end(JSON.stringify(data));
}
function signature(body) {
  return createHmac('sha256', secret).update(JSON.stringify(body)).digest('hex');
}
const insert = db.prepare(
  'INSERT INTO submissions(id,created_at,consented_at,contact_type,contact_value,email,wechat,name,company,team_size,topics,message,privacy_version,source,campaign) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)',
);
const reqInsert = db.prepare(
  'INSERT INTO requests(key,signature,submission_id,created_at) VALUES(?,?,?,?)',
);
const notificationInsert = db.prepare(
  'INSERT INTO notifications(id,submission_id,next_at) VALUES(?,?,?)',
);
const knownRequest = db.prepare('SELECT 1 FROM requests WHERE key=?');
const contactBuckets = new Map();
function contactBucketKey(body) {
  const normalized =
    body.contactType === 'phone'
      ? body.contactValue.replace(/\D/g, '')
      : body.contactType === 'email'
        ? body.contactValue.trim().toLowerCase()
        : body.contactValue.trim();
  return createHmac('sha256', secret).update(`${body.contactType}:${normalized}`).digest('hex');
}
function submit(key, body) {
  const existing = db.prepare('SELECT signature,submission_id FROM requests WHERE key=?').get(key);
  const sig = signature(body);
  if (existing)
    return existing.signature === sig ? { code: 200, id: existing.submission_id } : { code: 409 };
  const contactKey = contactBucketKey(body);
  const recent = (contactBuckets.get(contactKey) || []).filter(
    (time) => Date.now() - time < 3600000,
  );
  if (recent.length >= 3) return { code: 429 };
  const now = new Date().toISOString(),
    id = randomUUID();
  db.exec('BEGIN IMMEDIATE');
  try {
    const cleanTopics = Array.isArray(body.topics)
      ? body.topics
          .map((t) => cleanText(t, FIELD_LIMITS.topic))
          .filter(Boolean)
          .join('、')
      : '';
    insert.run(
      id,
      now,
      now,
      body.contactType,
      body.contactValue.trim(),
      cleanText(body.email ?? '', FIELD_LIMITS.contactValue),
      cleanText(body.wechat ?? '', FIELD_LIMITS.wechat),
      cleanText(body.name ?? '', FIELD_LIMITS.name),
      cleanText(body.company ?? '', FIELD_LIMITS.company),
      cleanText(body.teamSize ?? '', FIELD_LIMITS.teamSize),
      cleanTopics,
      cleanText(body.message ?? '', FIELD_LIMITS.message),
      body.privacyVersion,
      body.source,
      JSON.stringify(body.campaign ?? {}),
    );
    reqInsert.run(key, sig, id, now);
    notificationInsert.run(randomUUID(), id, now);
    db.exec('COMMIT');
    recent.push(Date.now());
    contactBuckets.set(contactKey, recent);
    return { code: 201, id };
  } catch (e) {
    db.exec('ROLLBACK');
    throw e;
  }
}
const buckets = new Map();
function rateLimit(ip) {
  const now = Date.now(),
    entry = buckets.get(ip) || [];
  const recent = entry.filter((t) => now - t < 600000);
  recent.push(now);
  buckets.set(ip, recent);
  return recent.length > 5;
}
const transport = process.env.SMTP_HOST
  ? nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_SECURE === 'true',
      auth: process.env.SMTP_USER
        ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD }
        : undefined,
    })
  : null;
let delivering = false;
async function deliver() {
  if (!transport || !process.env.CONTACT_NOTIFY_TO || !process.env.CONTACT_NOTIFY_FROM) return;
  if (delivering) return;
  delivering = true;
  try {
    const jobs = db
      .prepare(
        'SELECT n.id AS notification_id,n.submission_id,n.attempts,s.created_at,s.source,s.contact_type,s.contact_value,s.email,s.wechat,s.name,s.company,s.team_size,s.topics,s.message FROM notifications n JOIN submissions s ON s.id=n.submission_id WHERE n.sent_at IS NULL AND n.next_at<=? ORDER BY n.next_at LIMIT 10',
      )
      .all(new Date().toISOString());
    for (const job of jobs) {
      try {
        const extraLines = [
          job.email ? `邮箱：${job.email}` : '',
          job.wechat ? `微信号：${job.wechat}` : '',
          job.team_size ? `公司人数：${job.team_size}` : '',
          job.topics ? `关注场景：${job.topics}` : '',
        ]
          .filter(Boolean)
          .join('\n');
        await transport.sendMail({
          from: process.env.CONTACT_NOTIFY_FROM,
          to: process.env.CONTACT_NOTIFY_TO,
          subject: `SailAI 新咨询 ${job.notification_id}`,
          text: `咨询编号：${job.submission_id}\n提交时间：${job.created_at}\n来源：${job.source}\n联系渠道：${job.contact_type}\n联系方式：${job.contact_value}${extraLines ? `\n${extraLines}` : ''}\n称呼：${job.name || ''}\n公司：${job.company || ''}\n留言：${job.message || ''}`,
        });
        db.prepare(
          'UPDATE notifications SET sent_at=?,attempts=attempts+1,last_error=NULL WHERE id=?',
        ).run(new Date().toISOString(), job.notification_id);
      } catch (e) {
        const delays = [60000, 300000, 1800000, 7200000];
        const next = new Date(Date.now() + delays[Math.min(job.attempts, 3)]).toISOString();
        db.prepare(
          'UPDATE notifications SET attempts=attempts+1,next_at=?,last_error=? WHERE id=?',
        ).run(next, String(e).slice(0, 300), job.notification_id);
        console.error(
          job.attempts + 1 >= 4
            ? 'notification requires attention'
            : 'notification delivery failed',
          job.notification_id,
        );
      }
    }
  } finally {
    delivering = false;
  }
}
const server = http.createServer(async (req, res) => {
  if (req.url === '/healthz') {
    json(res, 200, { ok: true });
    return;
  }
  if (req.url !== '/api/contact' || req.method !== 'POST') {
    json(res, 404, { error: 'not_found' });
    return;
  }
  if (!process.env.CONTACT_NOTIFY_TO || !process.env.CONTACT_NOTIFY_FROM || !transport) {
    json(res, 503, { error: 'not_configured' });
    return;
  }
  const forwardedIp = req.headers['x-real-ip'];
  const ip =
    process.env.CONTACT_TRUST_PROXY === 'true' &&
    typeof forwardedIp === 'string' &&
    isIP(forwardedIp)
      ? forwardedIp
      : req.socket.remoteAddress || 'unknown';
  const key = req.headers['idempotency-key'];
  const validKey = typeof key === 'string' && /^[0-9a-f]{8}-[0-9a-f-]{27,}$/.test(key);
  if ((!validKey || !knownRequest.get(key)) && rateLimit(ip)) {
    json(res, 429, { error: 'rate_limited' }, { 'Retry-After': '600' });
    return;
  }
  if (!validKey) {
    json(res, 400, { error: 'invalid_key' });
    return;
  }
  let chunks = [],
    size = 0;
  try {
    for await (const chunk of req) {
      size += chunk.length;
      if (size > maxBytes) {
        json(res, 413, { error: 'too_large' });
        return;
      }
      chunks.push(chunk);
    }
  } catch {
    json(res, 400, { error: 'bad_body' });
    return;
  }
  let body;
  try {
    body = JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    json(res, 400, { error: 'invalid_json' });
    return;
  }
  if (!validateContactPayload(body)) {
    json(res, 422, { error: 'invalid_fields' });
    return;
  }
  if (body.website) {
    json(res, 201, { received: true, receiptId: randomUUID() });
    return;
  }
  try {
    const result = submit(key, body);
    if (result.code === 409) {
      json(res, 409, { error: 'idempotency_conflict' });
      return;
    }
    if (result.code === 429) {
      json(res, 429, { error: 'contact_rate_limited' }, { 'Retry-After': '3600' });
      return;
    }
    json(res, result.code, { received: true, receiptId: result.id });
    deliver().catch((e) => console.error('notification worker failed', e));
  } catch (e) {
    console.error('submission storage failed', e);
    json(res, 503, { error: 'storage_unavailable' });
  }
});
const port = Number(process.env.CONTACT_PORT || 8787);
server.listen(port, '0.0.0.0', () => {
  console.log(`contact service listening on ${port}`);
  deliver().catch((e) => console.error('notification worker failed', e));
});
const timer = setInterval(
  () => deliver().catch((e) => console.error('notification worker failed', e)),
  30000,
);
timer.unref();
function cleanupOldRecords() {
  const requestCutoff = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
  const retentionCutoff = new Date(Date.now() - retentionDays * 24 * 60 * 60 * 1000).toISOString();
  db.exec('BEGIN IMMEDIATE');
  try {
    db.prepare('DELETE FROM requests WHERE created_at < ?').run(requestCutoff);
    db.prepare(
      'DELETE FROM notifications WHERE submission_id IN (SELECT id FROM submissions WHERE created_at < ?)',
    ).run(retentionCutoff);
    db.prepare('DELETE FROM submissions WHERE created_at < ?').run(retentionCutoff);
    db.exec('COMMIT');
  } catch (error) {
    db.exec('ROLLBACK');
    console.error('contact record cleanup failed', error);
  }
  for (const [ip, times] of buckets) {
    const fresh = times.filter((t) => Date.now() - t < 600000);
    if (fresh.length) buckets.set(ip, fresh);
    else buckets.delete(ip);
  }
  for (const [key, times] of contactBuckets) {
    const fresh = times.filter((time) => Date.now() - time < 3600000);
    if (fresh.length) contactBuckets.set(key, fresh);
    else contactBuckets.delete(key);
  }
}
cleanupOldRecords();
const cleanup = setInterval(
  cleanupOldRecords,
  process.env.NODE_ENV === 'test' ? 100 : 60 * 60 * 1000,
);
cleanup.unref();
