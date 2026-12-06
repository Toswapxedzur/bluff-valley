// Built-server reconnect/rules regression in a fresh disposable LOCAL database.
// Example: node --env-file=/path/to/local-smoke.env scripts/smoke-table-options.js
// Never loads .env or mutates the configured database. Requires an existing build/.
import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { once } from 'node:events';
import http from 'node:http';
import { spawn } from 'node:child_process';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import mysql from 'mysql2/promise';
import WebSocket from 'ws';
import { C2S, S2C } from '../src/lib/poker/protocol.js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const url = process.env.DATABASE_URL ? new URL(process.env.DATABASE_URL) : null;
const host = url?.hostname || process.env.MYSQL_HOST;
assert.ok(['localhost', '127.0.0.1', '::1'].includes(host), 'refusing a non-local MySQL host');
const admin = await mysql.createConnection({ host, port: Number(url?.port || process.env.MYSQL_PORT || 3306),
  user: url ? decodeURIComponent(url.username) : process.env.MYSQL_USER,
  password: url ? decodeURIComponent(url.password) : process.env.MYSQL_PASSWORD });
const name = `blv_logic_options_${randomBytes(5).toString('hex')}`;
const clients = [], sleep = ms => new Promise(r => setTimeout(r, ms));
let db, server, output = '';

async function connect(token) {
  const ws = new WebSocket(`ws://127.0.0.1:${process.env.PORT}/ws`, token ? { headers: { Cookie: `casino_session=${token}` } } : {});
  const client = { ws, frames: [], send: msg => ws.send(JSON.stringify(msg)) };
  clients.push(client);
  ws.on('message', raw => client.frames.push(JSON.parse(raw.toString())));
  ws.on('error', () => {});
  await once(ws, 'open', { signal: AbortSignal.timeout(5000) });
  client.wait = async (predicate, after = 0, timeout = 5000) => {
    const until = Date.now() + timeout;
    while (Date.now() < until) {
      const frame = client.frames.slice(after).find(predicate);
      if (frame) return frame;
      await sleep(20);
    }
    throw Error('Timed out waiting for expected socket state');
  };
  client.send({ t: C2S.HELLO });
  await client.wait(m => m.t === S2C.HELLO_OK);
  return client;
}

try {
  await admin.query(`CREATE DATABASE ${name} CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);
  process.env.MYSQL_DATABASE = name;
  if (url) { url.pathname = '/' + name; process.env.DATABASE_URL = url.href; }
  db = await import('../src/lib/server/db.js');
  await (await import('../src/lib/server/migrate.js')).ensureMigrated();
  const { createSession } = await import('../src/lib/server/auth.js');
  const ids = ['options-a', 'options-b', 'options-c'], tokens = [];
  for (const id of ids) {
    await db.execute('INSERT INTO user(id,email,display_name,created_at,chips) VALUES(?,?,?,?,1000)', [id, id + '@example.test', id, Date.now()]);
    tokens.push((await createSession(id)).token);
  }
  const probe = http.createServer();
  await new Promise(r => probe.listen(0, '127.0.0.1', r));
  process.env.PORT = String(probe.address().port);
  await new Promise(r => probe.close(r));
  const origin = `http://127.0.0.1:${process.env.PORT}`;
  server = spawn(process.execPath, ['server.js'], { cwd: root, detached: true,
    env: { ...process.env, HOST: '127.0.0.1', ORIGIN: origin }, stdio: ['ignore', 'pipe', 'pipe'] });
  for (const stream of [server.stdout, server.stderr]) stream.on('data', chunk => { output = (output + chunk).slice(-8000); });
  let ready = false;
  for (let attempt = 0; attempt < 100; attempt++) {
    assert.equal(server.exitCode, null, 'built server exited during startup');
    try { ready = (await fetch(origin)).ok; } catch {}
    if (ready) break;
    await sleep(100);
  }
  assert.ok(ready, 'built HTTP server became available');
  const seated = [];
  for (const token of tokens) seated.push(await connect(token));
  seated[0].send({ t: 'table.create', name: 'Options socket smoke', variant: 'holdem', smallBlind: 1, bigBlind: 2,
    maxSeats: 3, minBuyin: 2, maxBuyin: 200, buyin: 100, ante: 2, actionTimeoutMs: 15000, straddle: true, runItTwice: true });
  const tableId = (await seated[0].wait(m => m.t === 'table.created')).tableId;
  for (let seat = 1; seat < seated.length; seat++) {
    seated[seat].send({ t: 'table.join', tableId });
    seated[seat].send({ t: 'table.sit', tableId, seat, buyin: 100 });
    await seated[seat].wait(m => m.t === 'table.state' && m.table.seats.some(s => s.userId === ids[seat]));
  }
  const spectator = await connect(); spectator.send({ t: 'table.join', tableId });
  const started = (await spectator.wait(m => m.t === 'table.state' && m.table.toActSeat != null && m.table.seats.filter(s => s.inHand).length === 3)).table;
  assert.equal(started.config.ante, 2); assert.equal(started.config.actionTimeoutMs, 15000);
  assert.equal(started.config.straddle, true); assert.equal(started.config.runItTwice, true);
  assert.equal(started.seats.reduce((n, s) => n + s.stack, started.potTotal), 300);
  const actor = started.toActSeat, disconnectedAt = spectator.frames.length;
  const closed = once(seated[actor].ws, 'close'); seated[actor].ws.close(); await closed;
  await spectator.wait(m => m.t === 'table.state' && m.table.toActSeat === actor && m.table.actionDeadline - Date.now() <= 8500, disconnectedAt);
  seated[actor] = await connect(tokens[actor]); seated[actor].send({ t: 'table.join', tableId });
  const restored = (await seated[actor].wait(m => m.t === 'table.state' && m.table.toActSeat === actor
    && m.table.actionDeadline - Date.now() > 13000)).table;
  assert.ok(restored.actionDeadline - Date.now() > 13000, 'reconnect restores the configured 15s clock');
  const reserveBefore = restored.seats.find(s => s.seat === actor).timeBankMs;
  const cursor = spectator.frames.length;
  const extended = (await spectator.wait(m => m.t === 'table.state' && m.table.toActSeat === actor
    && m.table.seats.find(s => s.seat === actor)?.usingTimeBank, cursor, 18000)).table;
  assert.equal(extended.seats.find(s => s.seat === actor).timeBankMs, reserveBefore - 20000);
  assert.ok(extended.actionDeadline - Date.now() > 18000, 'one 20s reserve extension follows reconnect');
  assert.equal(spectator.frames.some(m => m.t === 'table.private'), false, 'spectator receives no hole cards');
  for (const client of seated) client.send({ t: 'table.stand', tableId });
  let escrow;
  for (let attempt = 0; attempt < 100; attempt++) {
    escrow = await db.query('SELECT stack FROM poker_escrow WHERE table_id=?', [tableId]);
    if (!escrow.length) break;
    await sleep(50);
  }
  assert.equal(escrow.length, 0, 'every leaving stack cashed out');
  const [wallet] = await db.query('SELECT SUM(chips) AS chips FROM user WHERE id IN (?,?,?)', ids);
  const [rewards] = await db.query("SELECT COALESCE(SUM(delta),0) AS chips FROM chip_ledger WHERE user_id IN (?,?,?) AND reason IN ('achievement_reward','quest_reward')", ids);
  assert.equal(Number(wallet.chips), 3000 + Number(rewards.chips));
  const replays = await db.query('SELECT replay_json FROM match_replay WHERE table_id=?', [tableId]);
  assert.ok(replays.length > 0, 'durable recording exists');
  for (const row of replays) {
    const doc = JSON.parse(row.replay_json);
    assert.equal(doc.config.ante, 2); assert.equal(doc.config.actionTimeoutMs, 15000);
    assert.equal(doc.final.nets.reduce((n, p) => n + p.net, 0), 0);
  }
  assert.equal(clients.flatMap(c => c.frames).filter(m => m.t === 'error').length, 0);
  console.log(JSON.stringify({ passed: true, players: 3, ante: 2, straddle: true, runItTwice: true,
    actionTimeoutMs: 15000, reconnectReserveMs: 20000, walletChips: Number(wallet.chips), remainingEscrow: 0,
    replays: replays.length, spectatorPrivateFrames: 0 }));
} catch (err) {
  console.error(output);
  throw err;
} finally {
  for (const client of clients) client.ws.terminate();
  if (server && server.exitCode === null && server.signalCode === null) {
    const ended = once(server, 'exit'); process.kill(-server.pid, 'SIGTERM');
    const timer = setTimeout(() => { try { process.kill(-server.pid, 'SIGKILL'); } catch {} }, 5000);
    try { await ended; } finally { clearTimeout(timer); }
  }
  if (db) await db.closePool();
  await admin.query(`DROP DATABASE IF EXISTS ${name}`); await admin.end();
}
