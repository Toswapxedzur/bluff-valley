// Broad legacy integration smokes, each in a fresh disposable LOCAL schema.
// Run: node --env-file=/path/to/local-smoke.env scripts/smoke-local-suite.js
// Success requires a completion marker as well as exit 0: older smoke scripts
// used process.exit(0) in finally, which could conceal a failed assertion.
import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { spawn } from 'node:child_process';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import mysql from 'mysql2/promise';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
export function isolatedDatabaseEnv(name, source = process.env) {
  assert.match(name, /^blv_logic_[a-z0-9_]+$/);
  const configured = source.DATABASE_URL ? new URL(source.DATABASE_URL) : null;
  const host = configured?.hostname.replace(/^\[|\]$/g, '') || source.MYSQL_HOST;
  assert.ok(['127.0.0.1', 'localhost', '::1'].includes(host), 'refusing a non-local MySQL host');
  const port = configured?.port || source.MYSQL_PORT || '3306';
  const url = new URL(`mysql://${host === '::1' ? '[::1]' : host}:${port}/${name}`);
  url.username = configured ? decodeURIComponent(configured.username) : source.MYSQL_USER || 'root';
  url.password = configured ? decodeURIComponent(configured.password) : source.MYSQL_PASSWORD || '';
  return { ...source, DATABASE_URL: url.href, MYSQL_HOST: host, MYSQL_PORT: String(port),
    MYSQL_USER: decodeURIComponent(url.username), MYSQL_PASSWORD: decodeURIComponent(url.password), MYSQL_DATABASE: name };
}

const cases = [
  ['smoke-wallet.js', '[smoke-wallet] OK'],
  ['smoke-bank.js', '[smoke-bank] ALL OK'],
  ['smoke-escrow.js', '[smoke-escrow] ALL OK'],
  ['smoke-hub-concurrency.js', '[smoke-hub-concurrency] ALL OK'],
  ['smoke-hub.js', '[smoke-hub] ALL OK']
];

function run(args, env) {
  return new Promise(resolveResult => {
    const child = spawn(process.execPath, args, { cwd: root, env, detached: true, stdio: ['ignore', 'pipe', 'pipe'] });
    let output = '', timedOut = false;
    for (const stream of [child.stdout, child.stderr]) stream.on('data', chunk => { output = (output + chunk).slice(-16000); });
    const timer = setTimeout(() => { timedOut = true; process.kill(-child.pid, 'SIGTERM'); }, 20000);
    const killTimer = setTimeout(() => { if (child.exitCode === null && child.signalCode === null) process.kill(-child.pid, 'SIGKILL'); }, 25000);
    child.once('error', error => { clearTimeout(timer); clearTimeout(killTimer); resolveResult({ code: null, timedOut, output: error.message }); });
    child.once('close', code => { clearTimeout(timer); clearTimeout(killTimer); resolveResult({ code, timedOut, output }); });
  });
}
export async function runSuite() {
  const pinned = isolatedDatabaseEnv('blv_logic_probe');
  const adminUrl = new URL(pinned.DATABASE_URL); adminUrl.pathname = '/';
  const admin = await mysql.createConnection({ uri: adminUrl.href });
  const results = [];
  try {
    for (const [file, marker] of cases) {
      const name = `blv_logic_suite_${randomBytes(6).toString('hex')}`;
      await admin.query(`CREATE DATABASE ${name} CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);
      const env = isolatedDatabaseEnv(name);
      try {
        const migrated = await run(['scripts/migrate.js'], env);
        assert.ok(migrated.code === 0 && !migrated.timedOut, 'isolated schema migration must succeed');
        const result = await run(['scripts/' + file], env);
        const passed = result.code === 0 && !result.timedOut && result.output.includes(marker);
        results.push({ file, passed, exitCode: result.code, completionMarker: result.output.includes(marker), timedOut: result.timedOut });
        console.log(JSON.stringify(results.at(-1)));
        if (!passed) console.log(result.output || '(no completion output)');
      } finally { await admin.query(`DROP DATABASE IF EXISTS ${name}`); }
    }
  } finally { await admin.end(); }
  assert.ok(results.every(r => r.passed), 'one or more isolated integration smokes failed');
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await runSuite();
