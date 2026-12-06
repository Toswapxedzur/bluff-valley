import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { isolatedDatabaseEnv } from './smoke-local-suite.js';

test('discrete local settings pin the child URL despite a conflicting project env file', () => {
  const dir = mkdtempSync(join(tmpdir(), 'bv-smoke-env-'));
  try {
    writeFileSync(join(dir, '.env'), 'DATABASE_URL=mysql://wrong:wrong@external.invalid/real\nMYSQL_DATABASE=real\n');
    const env = isolatedDatabaseEnv('blv_logic_fixture', { MYSQL_HOST: '127.0.0.1', MYSQL_PORT: '3313', MYSQL_USER: 'fixture', MYSQL_PASSWORD: 'p@ss:/?' });
    const result = spawnSync(process.execPath, ['--input-type=module', '-e', `
      process.loadEnvFile('.env');
      const u = new URL(process.env.DATABASE_URL);
      console.log(JSON.stringify([u.hostname, u.port, u.pathname, decodeURIComponent(u.username), decodeURIComponent(u.password)]));
    `], { cwd: dir, env, encoding: 'utf8' });
    assert.equal(result.status, 0);
    assert.deepEqual(JSON.parse(result.stdout), ['127.0.0.1', '3313', '/blv_logic_fixture', 'fixture', 'p@ss:/?']);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test('the authoritative URL must be local and its database is replaced', () => {
  assert.throws(() => isolatedDatabaseEnv('blv_logic_fixture', { DATABASE_URL: 'mysql://u:p@external.invalid/real', MYSQL_HOST: '127.0.0.1' }), /non-local/);
  const env = isolatedDatabaseEnv('blv_logic_fixture', { DATABASE_URL: 'mysql://u:p@localhost:3313/old', MYSQL_DATABASE: 'ignored' });
  assert.equal(new URL(env.DATABASE_URL).pathname, '/blv_logic_fixture');
  assert.equal(env.MYSQL_DATABASE, 'blv_logic_fixture');
});
