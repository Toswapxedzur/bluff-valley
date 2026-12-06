import test from 'node:test';
import assert from 'node:assert/strict';
import { createHand, applyAction, legalActions } from './holdem.js';
import { shuffle, standardDeck } from './cards.js';

function seeded(seed) {
  return () => { seed = (Math.imul(seed, 1664525) + 1013904223) | 0; return (seed >>> 0) / 2 ** 32; };
}

test('individually safe stacks cannot create an unsafe combined pot or winner stack', () => {
  const stack = 2 ** 52 + 1;
  assert.equal(Number.isSafeInteger(stack), true);
  assert.throws(() => createHand({ players: [{ id: 'a', seat: 0, stack }, { id: 'b', seat: 1, stack }],
    buttonSeat: 0, smallBlind: 1, bigBlind: 2, deck: standardDeck() }), /combined player stacks/);
});

test('ante, straddle and run-it-twice combinations finish legally and conserve short/deep stacks', () => {
  let cases = 0;
  for (const count of [2, 3, 6]) for (const ante of [0, 1, 2]) {
    for (const straddle of [false, true]) for (const runItTwice of [false, true]) {
      for (const stack of [2, 5, 100]) {
        const rng = seeded(++cases);
        const config = { players: Array.from({ length: count }, (_, seat) => ({ seat, id: `p${seat}`, stack: stack + seat % 2 })),
          buttonSeat: cases % count, smallBlind: 1, bigBlind: 2, ante, straddle, runItTwice,
          deck: shuffle(standardDeck(), rng) };
        const before = structuredClone(config), total = config.players.reduce((n, p) => n + p.stack, 0);
        let state = createHand(config), steps = 0;
        while (state.street !== 'complete') {
          assert.ok(++steps < 100, `case ${cases} must not stall`);
          const menu = legalActions(state);
          assert.notEqual(menu.toActSeat, null);
          const action = menu.actions.find(a => a.type === 'allin')
            || menu.actions.find(a => a.type === 'call') || menu.actions.find(a => a.type === 'check');
          assert.ok(action, `case ${cases} has a legal progression`);
          state = applyAction(state, { seat: menu.toActSeat, type: action.type }).state;
        }
        assert.equal(state.players.reduce((n, p) => n + p.stack, 0), total, `case ${cases}: chips conserved`);
        assert.ok(state.players.every(p => Number.isSafeInteger(p.stack) && p.stack >= 0));
        assert.deepEqual(config, before, `case ${cases}: caller inputs preserved`);
        assert.equal(new Set(state.board).size, state.board.length);
        if (state.result?.runItTwice) {
          const boards = state.result.runs.flatMap(r => r.board);
          assert.equal(new Set(boards).size, boards.length, 'preflop runs use disjoint cards');
        }
      }
    }
  }
  assert.equal(cases, 108);
});
