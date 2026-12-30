import { DatabaseSync } from 'node:sqlite';

const path = process.env.CONTACT_DB_PATH || './data/contact.sqlite';
let db;
try {
  db = new DatabaseSync(path, { readOnly: true });
  const now = new Date().toISOString();
  const state = db
    .prepare(
      `SELECT count(*) AS pending,
        sum(CASE WHEN n.attempts >= 4 THEN 1 ELSE 0 END) AS needs_attention,
        sum(CASE WHEN n.next_at <= ? THEN 1 ELSE 0 END) AS due,
        min(s.created_at) AS oldest_created_at
       FROM notifications n JOIN submissions s ON s.id=n.submission_id
       WHERE n.sent_at IS NULL`,
    )
    .get(now);
  const oldestPendingSeconds = state.oldest_created_at
    ? Math.max(0, Math.floor((Date.now() - Date.parse(state.oldest_created_at)) / 1000))
    : 0;
  const result = {
    pending: state.pending,
    due: state.due || 0,
    needsAttention: state.needs_attention || 0,
    oldestPendingSeconds,
  };
  console.log(JSON.stringify(result));
  if (result.needsAttention > 0) process.exitCode = 2;
} catch {
  console.error('Unable to read contact notification status');
  process.exitCode = 1;
} finally {
  db?.close();
}
