import test from 'node:test';
import assert from 'node:assert/strict';
import { buildReplay } from './replay-build.js';

const row = () => ({ id: 'replay', mode: 'poker', players: [], ended_at: Date.now(),
  replay_json: '{truncated', final_json: JSON.stringify({ pot: 20, winners: [0] }) });

test('a damaged replay document preserves its final summary without exposing raw data', async () => {
  const result = await buildReplay(row(), { id: 'owner', isAdmin: true });
  assert.deepEqual(result.final, { pot: 20, winners: [0] });
  assert.equal(result.steps, null);
  assert.equal(result.privates, null);
  assert.equal('replay_json' in result, false);
});

test('replay access is checked before decoding a damaged document', async () => {
  assert.equal(await buildReplay(row(), null), null);
});

test('damaged replay and summary documents degrade to unavailable playback', async () => {
  const result = await buildReplay({ ...row(), final_json: '{broken' }, { isAdmin: true });
  assert.equal(result.final, null);
  assert.equal(result.steps, null);
});
