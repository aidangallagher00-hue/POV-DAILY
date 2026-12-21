const assert = require('node:assert/strict');
const test = require('node:test');
const {
  createSeries,
  resolveRead,
  resolveAssignment
} = require('../linebacker.js');

test('a defensive series has six shuffled snaps with three runs and three passes', () => {
  const series = createSeries(() => 0.25);

  assert.equal(series.length, 6);
  assert.equal(series.filter(play => play.type === 'run').length, 3);
  assert.equal(series.filter(play => play.type === 'pass').length, 3);
  assert.equal(new Set(series.map(play => play.id)).size, 6);
});

test('a correct run or pass read advances to the assignment decision', () => {
  for (const type of ['run', 'pass']) {
    const play = createSeries().find(item => item.type === type);
    assert.deepEqual(resolveRead(play, type), { correct: true, yards: 0 });
    assert.deepEqual(resolveRead(play, type === 'run' ? 'pass' : 'run'), { correct: false, yards: 8 });
  }
});

test('correct assignments stop the play and wrong assignments yield simulated yards', () => {
  const run = createSeries().find(play => play.type === 'run');
  const pass = createSeries().find(play => play.type === 'pass');
  const wrongRunGap = { left: 'middle', middle: 'right', right: 'left' }[run.target];
  const wrongReceiver = { A: 'B', B: 'C', C: 'A' }[pass.target];

  assert.deepEqual(resolveAssignment(run, run.target), { correct: true, yards: 0 });
  assert.deepEqual(resolveAssignment(run, wrongRunGap), { correct: false, yards: 5 });
  assert.deepEqual(resolveAssignment(pass, pass.target), { correct: true, yards: 0 });
  assert.deepEqual(resolveAssignment(pass, wrongReceiver), { correct: false, yards: 6 });
});

test('the resolver rejects invalid read and assignment choices', () => {
  const play = createSeries()[0];

  assert.throws(() => resolveRead(play, 'blitz'), /read must be run or pass/);
  assert.throws(() => resolveAssignment(play, 'safety'), /assignment is not valid/);
});
