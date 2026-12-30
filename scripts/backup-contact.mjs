import { backup, DatabaseSync } from 'node:sqlite';
import { chmodSync, linkSync, rmSync, statSync } from 'node:fs';
import { basename, dirname, join, resolve } from 'node:path';
import { randomUUID } from 'node:crypto';

const sourcePath = resolve(process.env.CONTACT_DB_PATH || './data/contact.sqlite');
const destination = process.argv[2] && resolve(process.argv[2]);
if (!destination || destination === sourcePath) {
  console.error('Usage: node scripts/backup-contact.mjs /path/to/new-backup.sqlite');
  process.exit(2);
}

const temporary = join(dirname(destination), `.${basename(destination)}.${randomUUID()}.tmp`);
process.umask(0o077);
let source;
let copy;
try {
  if (!statSync(sourcePath).isFile()) throw new Error('source is not a regular file');
  source = new DatabaseSync(sourcePath, { readOnly: true });
  await backup(source, temporary);
  chmodSync(temporary, 0o600);
  copy = new DatabaseSync(temporary, { readOnly: true });
  if (copy.prepare('PRAGMA quick_check').get().quick_check !== 'ok') {
    throw new Error('backup integrity check failed');
  }
  for (const table of ['submissions', 'requests', 'notifications']) {
    copy.prepare(`SELECT count(*) AS total FROM ${table}`).get();
  }
  copy.close();
  copy = null;
  linkSync(temporary, destination);
  console.log(`Verified contact backup: ${destination}`);
} catch (error) {
  console.error(`Contact backup failed: ${error.message}`);
  process.exitCode = 1;
} finally {
  copy?.close();
  source?.close();
  rmSync(temporary, { force: true });
}
