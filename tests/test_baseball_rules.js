const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const context = vm.createContext({ window: {} });
vm.runInContext(
  fs.readFileSync(path.join(__dirname, '..', 'baseball-rules.js'), 'utf8'),
  context,
  { filename: 'baseball-rules.js' }
);

const isWalkOff = context.window.POV_BASEBALL_RULES.isWalkOff;
const game = {
  half: 'bottom',
  inning: 9,
  battingTeam: 'Boston Red Sox',
  homeTeam: 'Boston Red Sox',
  homeScore: 3,
  awayScore: 4
};

test('a 5-4 Red Sox lead after trailing 4-3 in the bottom of the ninth is a walk-off', () => {
  assert.equal(isWalkOff({ ...game, homeScore: 5 }), true);
});

test('a home lead in extra innings also ends the game', () => {
  assert.equal(isWalkOff({ ...game, inning: 12, homeScore: 5 }), true);
});

test('a tied or trailing home team does not end the game', () => {
  assert.equal(isWalkOff({ ...game, homeScore: 4 }), false);
  assert.equal(isWalkOff({ ...game, homeScore: 3 }), false);
});

test('only the bottom half after the ninth can be a walk-off', () => {
  assert.equal(isWalkOff({ ...game, half: 'top' }), false);
  assert.equal(isWalkOff({ ...game, inning: 8 }), false);
});
