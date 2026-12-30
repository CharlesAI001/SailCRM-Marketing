import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn, spawnSync, execFileSync } from 'node:child_process';
import { once } from 'node:events';
import { chmodSync, copyFileSync, existsSync, mkdtempSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { randomUUID } from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';
import { SMTPServer } from 'smtp-server';
import { normalizeContactSource, PRIVACY_VERSION, validateContactPayload } from './schema.mjs';

const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

test('contact submissions persist and retries do not duplicate leads', async () => {
  const directory = mkdtempSync(join(tmpdir(), 'sailcrm-contact-test-'));
  const dbPath = join(directory, 'contact.sqlite');
  new DatabaseSync(dbPath).close();
  chmodSync(dbPath, 0o644);
  const port = 28000 + Math.floor(Math.random() * 10000);
  const child = spawn(process.execPath, ['services/contact/server.mjs'], {
    cwd: process.cwd(),
    env: {
      ...process.env,
      CONTACT_DB_PATH: dbPath,
      CONTACT_HASH_SECRET: 'a-long-test-only-secret',
      CONTACT_NOTIFY_TO: 'team@example.com',
      CONTACT_NOTIFY_FROM: 'site@example.com',
      SMTP_HOST: '127.0.0.1',
      SMTP_PORT: '1',
      CONTACT_PORT: String(port),
      CONTACT_RETENTION_DAYS: '1',
      NODE_ENV: 'test',
      CONTACT_TRUST_PROXY: 'true',
    },
    stdio: 'ignore',
  });
  try {
    let ready = false;
    for (let i = 0; i < 50; i++) {
      try {
        const response = await fetch(`http://127.0.0.1:${port}/healthz`);
        if (response.ok) {
          ready = true;
          break;
        }
      } catch {}
      await pause(100);
    }
    assert.equal(ready, true, 'contact service should start');
    const body = {
      contactType: 'email',
      contactValue: 'test@example.com',
      name: '测试',
      company: '示例团队',
      message: '希望了解产品',
      consent: true,
      privacyVersion: PRIVACY_VERSION,
      source: 'direct',
      website: '',
      campaign: {},
    };
    const key = randomUUID();
    const send = (payload, requestKey = key, ip) =>
      fetch(`http://127.0.0.1:${port}/api/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Idempotency-Key': requestKey,
          ...(ip ? { 'X-Real-IP': ip } : {}),
        },
        body: JSON.stringify(payload),
      });
    const first = await send(body);
    assert.equal(first.status, 201);
    const receipt = (await first.json()).receiptId;
    const retry = await send(body);
    assert.equal(retry.status, 200);
    assert.equal((await retry.json()).receiptId, receipt);
    assert.equal((await send({ ...body, message: 'changed' })).status, 409);
    assert.equal((await send({ ...body, consent: false }, randomUUID())).status, 422);
    assert.equal(
      (await send({ ...body, message: 'x'.repeat(17000) }, randomUUID(), '192.0.2.31')).status,
      413,
    );
    assert.equal(
      (
        await send(
          { ...body, contactType: 'phone', contactValue: '+86 138 0000 0000' },
          randomUUID(),
          '192.0.2.10',
        )
      ).status,
      201,
    );
    assert.equal(
      (
        await send(
          { ...body, contactType: 'wechat', contactValue: 'sailcrm-demo' },
          randomUUID(),
          '192.0.2.11',
        )
      ).status,
      201,
    );
    for (let i = 0; i < 5; i++)
      assert.equal(
        (await send({ ...body, consent: false }, randomUUID(), '192.0.2.12')).status,
        422,
      );
    assert.equal((await send({ ...body, consent: false }, randomUUID(), '192.0.2.12')).status, 429);
    const retryAfterIpLimit = await send(body, key, '192.0.2.12');
    assert.equal(retryAfterIpLimit.status, 200);
    assert.equal((await retryAfterIpLimit.json()).receiptId, receipt);
    assert.equal((await send({ ...body, message: 'changed' }, key, '192.0.2.12')).status, 409);
    const database = new DatabaseSync(dbPath);
    const storedConsent = database
      .prepare('SELECT created_at,consented_at,privacy_version FROM submissions WHERE id=?')
      .get(receipt);
    assert.equal(storedConsent.consented_at, storedConsent.created_at);
    assert.equal(storedConsent.privacy_version, PRIVACY_VERSION);
    assert.equal(statSync(dbPath).mode & 0o777, 0o600);
    for (const suffix of ['-wal', '-shm']) {
      if (existsSync(dbPath + suffix)) assert.equal(statSync(dbPath + suffix).mode & 0o777, 0o600);
    }
    assert.equal(database.prepare('SELECT count(*) AS n FROM submissions').get().n, 3);
    assert.equal(database.prepare('SELECT count(*) AS n FROM notifications').get().n, 3);
    const backupPath = join(directory, 'snapshot.sqlite');
    execFileSync(process.execPath, ['scripts/backup-contact.mjs', backupPath], {
      env: { ...process.env, CONTACT_DB_PATH: dbPath },
      stdio: 'pipe',
    });
    assert.throws(
      () =>
        execFileSync(process.execPath, ['scripts/backup-contact.mjs', backupPath], {
          env: { ...process.env, CONTACT_DB_PATH: dbPath },
          stdio: 'pipe',
        }),
      'existing backups must not be overwritten',
    );
    const restoredPath = join(directory, 'restored.sqlite');
    copyFileSync(backupPath, restoredPath);
    const restored = new DatabaseSync(restoredPath, { readOnly: true });
    assert.equal(restored.prepare('PRAGMA quick_check').get().quick_check, 'ok');
    assert.equal(restored.prepare('SELECT count(*) AS n FROM submissions').get().n, 3);
    assert.equal(restored.prepare('SELECT count(*) AS n FROM notifications').get().n, 3);
    restored.close();
    const old = new Date(Date.now() - 3 * 86400000).toISOString();
    const oldId = randomUUID();
    database
      .prepare(
        'INSERT INTO submissions(id,created_at,consented_at,contact_type,contact_value,privacy_version,source) VALUES(?,?,?,?,?,?,?)',
      )
      .run(oldId, old, old, 'email', 'old@example.com', '2026-11-08', 'direct');
    database
      .prepare('INSERT INTO notifications(id,submission_id,next_at) VALUES(?,?,?)')
      .run(randomUUID(), oldId, old);
    database
      .prepare('INSERT INTO requests(key,signature,submission_id,created_at) VALUES(?,?,?,?)')
      .run(randomUUID(), 'old', oldId, old);
    let cleaned = false;
    for (let i = 0; i < 30; i++) {
      const oldSubmissions = database
        .prepare('SELECT count(*) AS n FROM submissions WHERE id=?')
        .get(oldId).n;
      const oldNotifications = database
        .prepare('SELECT count(*) AS n FROM notifications WHERE submission_id=?')
        .get(oldId).n;
      const oldRequests = database
        .prepare('SELECT count(*) AS n FROM requests WHERE submission_id=?')
        .get(oldId).n;
      if (!oldSubmissions && !oldNotifications && !oldRequests) {
        cleaned = true;
        break;
      }
      await pause(100);
    }
    assert.equal(cleaned, true, 'expired consultation and related records should be removed');
    assert.equal(database.prepare('SELECT count(*) AS n FROM submissions').get().n, 3);
    const limitedContact = { ...body, contactValue: 'limit@example.com' };
    const firstLimitedKey = randomUUID();
    for (let i = 0; i < 3; i++) {
      const response = await send(
        i === 1 ? { ...limitedContact, contactValue: 'LIMIT@example.com' } : limitedContact,
        i === 0 ? firstLimitedKey : randomUUID(),
        `192.0.2.${20 + i}`,
      );
      assert.equal(response.status, 201);
    }
    const fourth = await send(limitedContact, randomUUID(), '192.0.2.23');
    assert.equal(fourth.status, 429);
    assert.equal(fourth.headers.get('Retry-After'), '3600');
    assert.equal(
      (await send(limitedContact, firstLimitedKey, '192.0.2.24')).status,
      200,
      'a saved request must remain retryable after the contact reaches its limit',
    );
    assert.equal(database.prepare('SELECT count(*) AS n FROM submissions').get().n, 6);
    database.close();
  } finally {
    child.kill('SIGTERM');
    await pause(100);
    rmSync(directory, { recursive: true, force: true });
  }
});

test('placeholder hash secret fails before creating a consultation database', () => {
  const directory = mkdtempSync(join(tmpdir(), 'sailcrm-config-test-'));
  const dbPath = join(directory, 'contact.sqlite');
  try {
    const result = spawnSync(process.execPath, ['services/contact/server.mjs'], {
      cwd: process.cwd(),
      env: {
        ...process.env,
        CONTACT_DB_PATH: dbPath,
        CONTACT_HASH_SECRET: 'replace-with-a-random-secret-of-at-least-16-characters',
      },
      encoding: 'utf8',
    });
    assert.notEqual(result.status, 0);
    assert.equal(existsSync(dbPath), false);
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});

test('notification status reports attention without exposing contact details', () => {
  const directory = mkdtempSync(join(tmpdir(), 'sailcrm-status-test-'));
  const dbPath = join(directory, 'contact.sqlite');
  const database = new DatabaseSync(dbPath);
  try {
    database.exec(
      'CREATE TABLE submissions(id TEXT PRIMARY KEY,created_at TEXT,contact_value TEXT); CREATE TABLE notifications(id TEXT PRIMARY KEY,submission_id TEXT,attempts INTEGER,next_at TEXT,sent_at TEXT)',
    );
    const id = randomUUID();
    const createdAt = new Date(Date.now() - 3600000).toISOString();
    database
      .prepare('INSERT INTO submissions(id,created_at,contact_value) VALUES(?,?,?)')
      .run(id, createdAt, 'private-visitor@example.com');
    database
      .prepare('INSERT INTO notifications(id,submission_id,attempts,next_at) VALUES(?,?,?,?)')
      .run(randomUUID(), id, 4, createdAt);
    const check = () =>
      spawnSync(process.execPath, ['scripts/contact-status.mjs'], {
        cwd: process.cwd(),
        env: { ...process.env, CONTACT_DB_PATH: dbPath },
        encoding: 'utf8',
      });
    const needsAttention = check();
    assert.equal(needsAttention.status, 2);
    assert.ok(!needsAttention.stdout.includes('private-visitor'));
    const state = JSON.parse(needsAttention.stdout);
    assert.equal(state.pending, 1);
    assert.equal(state.due, 1);
    assert.equal(state.needsAttention, 1);
    assert.ok(state.oldestPendingSeconds >= 3500);
    database.prepare('UPDATE notifications SET attempts=3').run();
    assert.equal(check().status, 0);
  } finally {
    database.close();
    rmSync(directory, { recursive: true, force: true });
  }
});

test('an existing consultation database gains consent timestamps without losing records', async () => {
  const directory = mkdtempSync(join(tmpdir(), 'sailcrm-migration-test-'));
  const dbPath = join(directory, 'contact.sqlite');
  const legacyId = randomUUID();
  const legacyTime = '2026-01-01T00:00:00.000Z';
  const oldDb = new DatabaseSync(dbPath);
  oldDb.exec(
    "CREATE TABLE submissions(id TEXT PRIMARY KEY, created_at TEXT NOT NULL, contact_type TEXT NOT NULL, contact_value TEXT NOT NULL, name TEXT, company TEXT, message TEXT, privacy_version TEXT NOT NULL, source TEXT NOT NULL, campaign TEXT, status TEXT NOT NULL DEFAULT 'new')",
  );
  oldDb
    .prepare(
      'INSERT INTO submissions(id,created_at,contact_type,contact_value,privacy_version,source) VALUES(?,?,?,?,?,?)',
    )
    .run(legacyId, legacyTime, 'email', 'legacy@example.com', '2026-11-08', 'direct');
  oldDb.close();
  const port = 28000 + Math.floor(Math.random() * 10000);
  const child = spawn(process.execPath, ['services/contact/server.mjs'], {
    cwd: process.cwd(),
    env: {
      ...process.env,
      CONTACT_DB_PATH: dbPath,
      CONTACT_HASH_SECRET: 'a-long-test-only-secret',
      CONTACT_NOTIFY_TO: 'team@example.com',
      CONTACT_NOTIFY_FROM: 'site@example.com',
      SMTP_HOST: '127.0.0.1',
      SMTP_PORT: '1',
      CONTACT_PORT: String(port),
      CONTACT_RETENTION_DAYS: '1000',
    },
    stdio: 'ignore',
  });
  try {
    let ready = false;
    for (let i = 0; i < 50; i++) {
      try {
        if ((await fetch(`http://127.0.0.1:${port}/healthz`)).ok) {
          ready = true;
          break;
        }
      } catch {}
      await pause(100);
    }
    assert.equal(ready, true);
    const database = new DatabaseSync(dbPath);
    assert.equal(
      database.prepare('SELECT consented_at FROM submissions WHERE id=?').get(legacyId)
        .consented_at,
      legacyTime,
    );
    const response = await fetch(`http://127.0.0.1:${port}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Idempotency-Key': randomUUID() },
      body: JSON.stringify({
        contactType: 'email',
        contactValue: 'new@example.com',
        consent: true,
        privacyVersion: PRIVACY_VERSION,
        source: 'direct',
      }),
    });
    assert.equal(response.status, 201);
    const newId = (await response.json()).receiptId;
    assert.equal(
      database
        .prepare('SELECT consented_at IS NOT NULL AS saved FROM submissions WHERE id=?')
        .get(newId).saved,
      1,
    );
    assert.equal(database.prepare('SELECT count(*) AS n FROM submissions').get().n, 2);
    database.close();
  } finally {
    child.kill('SIGTERM');
    await pause(100);
    rmSync(directory, { recursive: true, force: true });
  }
});

test('a saved consultation sends a notification and marks the outbox complete', async () => {
  const directory = mkdtempSync(join(tmpdir(), 'sailcrm-mail-test-'));
  let received = 0;
  let mailText = '';
  const smtp = new SMTPServer({
    authOptional: true,
    disabledCommands: ['STARTTLS'],
    onData(stream, _session, callback) {
      stream.on('data', (chunk) => {
        mailText += chunk.toString();
      });
      stream.on('end', () => {
        received++;
        callback();
      });
    },
  });
  await new Promise((resolve) => smtp.listen(0, '127.0.0.1', resolve));
  const smtpPort = smtp.server.address().port;
  const port = 28000 + Math.floor(Math.random() * 10000);
  const child = spawn(process.execPath, ['services/contact/server.mjs'], {
    cwd: process.cwd(),
    env: {
      ...process.env,
      CONTACT_DB_PATH: join(directory, 'contact.sqlite'),
      CONTACT_HASH_SECRET: 'a-long-test-only-secret',
      CONTACT_NOTIFY_TO: 'team@example.com',
      CONTACT_NOTIFY_FROM: 'site@example.com',
      SMTP_HOST: '127.0.0.1',
      SMTP_PORT: String(smtpPort),
      CONTACT_PORT: String(port),
    },
    stdio: 'ignore',
  });
  try {
    let ready = false;
    for (let i = 0; i < 50; i++) {
      try {
        if ((await fetch(`http://127.0.0.1:${port}/healthz`)).ok) {
          ready = true;
          break;
        }
      } catch {}
      await pause(100);
    }
    assert.equal(ready, true);
    const response = await fetch(`http://127.0.0.1:${port}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Idempotency-Key': randomUUID() },
      body: JSON.stringify({
        contactType: 'phone',
        contactValue: '+86 138 0000 0000',
        email: 'visitor@example.com',
        wechat: 'visitor_wx',
        name: '陈总',
        company: '远航工贸',
        teamSize: '15-40 人',
        topics: ['主动找海外买家与保利润', '1 分钟老报价表变英文 PI'],
        message: '',
        consent: true,
        privacyVersion: PRIVACY_VERSION,
        source: 'direct',
        website: '',
        campaign: {},
      }),
    });
    assert.equal(response.status, 201);
    const receiptId = (await response.json()).receiptId;
    const database = new DatabaseSync(join(directory, 'contact.sqlite'));
    const savedRow = database
      .prepare(
        'SELECT contact_type,contact_value,email,wechat,name,company,team_size,topics FROM submissions WHERE id=?',
      )
      .get(receiptId);
    assert.equal(savedRow.contact_type, 'phone');
    assert.equal(savedRow.contact_value, '+86 138 0000 0000');
    assert.equal(savedRow.email, 'visitor@example.com');
    assert.equal(savedRow.wechat, 'visitor_wx');
    assert.equal(savedRow.name, '陈总');
    assert.equal(savedRow.company, '远航工贸');
    assert.equal(savedRow.team_size, '15-40 人');
    assert.equal(savedRow.topics, '主动找海外买家与保利润、1 分钟老报价表变英文 PI');
    let sent = false;
    for (let i = 0; i < 50; i++) {
      if (database.prepare('SELECT sent_at FROM notifications').get()?.sent_at) {
        sent = true;
        break;
      }
      await pause(100);
    }
    assert.equal(sent, true, 'notification should leave the persistent outbox');
    assert.equal(received, 1);
    const [rawHeaders = '', rawBody = ''] = mailText.split(/\r?\n\r?\n/);
    const decodedBody = /content-transfer-encoding:\s*base64/i.test(rawHeaders)
      ? Buffer.from(rawBody.replace(/\s+/g, ''), 'base64').toString('utf8')
      : rawBody.replace(/=\r?\n/g, '');
    assert.ok(decodedBody.includes(receiptId));
    assert.ok(decodedBody.includes('visitor@example.com'));
    assert.ok(decodedBody.includes('visitor_wx'));
    assert.ok(decodedBody.includes('15-40 人'));
    assert.ok(decodedBody.includes('主动找海外买家与保利润'));
    assert.ok(!decodedBody.includes('undefined'));
    database.close();
  } finally {
    child.kill('SIGTERM');
    await new Promise((resolve) => smtp.close(resolve));
    await pause(100);
    rmSync(directory, { recursive: true, force: true });
  }
});

test('a failed notification resumes from the outbox after service restart', async () => {
  const directory = mkdtempSync(join(tmpdir(), 'sailcrm-recovery-test-'));
  const dbPath = join(directory, 'contact.sqlite');
  const port = 28000 + Math.floor(Math.random() * 10000);
  let allowDelivery = false;
  let delivered = 0;
  const smtp = new SMTPServer({
    authOptional: true,
    disabledCommands: ['STARTTLS'],
    onData(stream, _session, callback) {
      stream.resume();
      stream.on('end', () => {
        if (allowDelivery) {
          delivered++;
          callback();
        } else callback(new Error('temporary test delivery failure'));
      });
    },
  });
  await new Promise((resolve) => smtp.listen(0, '127.0.0.1', resolve));
  const smtpPort = smtp.server.address().port;
  const env = {
    ...process.env,
    CONTACT_DB_PATH: dbPath,
    CONTACT_HASH_SECRET: 'a-long-test-only-secret',
    CONTACT_NOTIFY_TO: 'team@example.com',
    CONTACT_NOTIFY_FROM: 'site@example.com',
    SMTP_HOST: '127.0.0.1',
    SMTP_PORT: String(smtpPort),
    CONTACT_PORT: String(port),
  };
  let child;
  const start = async () => {
    child = spawn(process.execPath, ['services/contact/server.mjs'], {
      cwd: process.cwd(),
      env,
      stdio: 'ignore',
    });
    for (let i = 0; i < 50; i++) {
      try {
        if ((await fetch(`http://127.0.0.1:${port}/healthz`)).ok) return;
      } catch {}
      await pause(100);
    }
    assert.fail('contact service should start');
  };
  const stop = async () => {
    if (child && child.exitCode === null) {
      child.kill('SIGTERM');
      await once(child, 'exit');
    }
  };
  let database;
  try {
    await start();
    const response = await fetch(`http://127.0.0.1:${port}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Idempotency-Key': randomUUID() },
      body: JSON.stringify({
        contactType: 'email',
        contactValue: 'restart@example.com',
        name: '',
        company: '',
        message: '',
        consent: true,
        privacyVersion: PRIVACY_VERSION,
        source: 'direct',
        website: '',
        campaign: {},
      }),
    });
    assert.equal(response.status, 201);
    database = new DatabaseSync(dbPath);
    let failed = false;
    for (let i = 0; i < 50; i++) {
      const job = database.prepare('SELECT attempts,sent_at,last_error FROM notifications').get();
      if (job?.attempts === 1 && !job.sent_at && job.last_error) {
        failed = true;
        break;
      }
      await pause(100);
    }
    assert.equal(failed, true, 'failed delivery must stay in the persistent outbox');
    await stop();
    database
      .prepare('UPDATE notifications SET next_at=? WHERE sent_at IS NULL')
      .run(new Date(Date.now() - 1000).toISOString());
    allowDelivery = true;
    await start();
    let recovered = false;
    for (let i = 0; i < 50; i++) {
      const job = database.prepare('SELECT attempts,sent_at,last_error FROM notifications').get();
      if (job?.attempts === 2 && job.sent_at && !job.last_error) {
        recovered = true;
        break;
      }
      await pause(100);
    }
    assert.equal(recovered, true, 'the restarted worker should deliver the saved task');
    assert.equal(delivered, 1);
    assert.equal(database.prepare('SELECT count(*) AS n FROM submissions').get().n, 1);
  } finally {
    await stop();
    database?.close();
    await new Promise((resolve) => smtp.close(resolve));
    rmSync(directory, { recursive: true, force: true });
  }
});

test('shared contact schema accepts config source and rejects legacy ai source', () => {
  const base = {
    contactType: 'phone',
    contactValue: '+86 138 0000 0000',
    email: 'lead@example.com',
    wechat: 'sailcrm_demo',
    name: '陈经理',
    company: '远航贸易',
    teamSize: '5-15 人',
    topics: ['主动找海外买家与保利润'],
    message: '灵活配置系统',
    consent: true,
    privacyVersion: PRIVACY_VERSION,
    source: 'config',
    website: '',
    campaign: { utm_source: 'homepage' },
  };
  assert.equal(validateContactPayload(base), true);
  assert.equal(validateContactPayload({ ...base, wechat: '' }), true);
  assert.equal(validateContactPayload({ ...base, email: 'not-an-email' }), false);
  assert.equal(validateContactPayload({ ...base, wechat: 'w'.repeat(65) }), false);
  assert.equal(validateContactPayload({ ...base, teamSize: 'x'.repeat(33) }), false);
  assert.equal(validateContactPayload({ ...base, topics: 'not-an-array' }), false);
  assert.equal(normalizeContactSource('config'), 'config');
  assert.equal(validateContactPayload({ ...base, source: 'ai' }), false);
  assert.equal(normalizeContactSource('ai'), 'direct');
  assert.equal(validateContactPayload({ ...base, privacyVersion: '2026-11-08' }), false);
});
