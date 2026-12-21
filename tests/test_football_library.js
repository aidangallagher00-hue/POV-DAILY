const assert = require('node:assert/strict');
const test = require('node:test');

global.window = {};
require('../football-library.js');
const drives = global.window.POV_FOOTBALL_LIBRARY;

test('classic football entries contain complete, ordered drive sequences', () => {
  assert.equal(drives.length, 5);

  for (const scenario of drives) {
    const drive = scenario.drive;
    assert.ok(drive.snaps.length > 1, `${scenario.id} should contain multiple snaps`);
    assert.equal(drive.start.quarter, scenario.plays[0].quarter);
    for (const key of ['clock', 'down', 'togo', 'yl']) {
      assert.equal(drive.snaps[0][key], drive.start[key], `${scenario.id} starting ${key}`);
    }

    const featured = drive.snaps.filter(snap => snap.featured);
    assert.equal(featured.length, 1, `${scenario.id} should have one featured snap`);
    assert.equal(drive.snaps[drive.featuredSnap], featured[0]);

    let previousClock = Infinity;
    for (const snap of drive.snaps) {
      const [minutes, seconds] = snap.clock.split(':').map(Number);
      const currentClock = minutes * 60 + seconds;
      assert.ok(currentClock <= previousClock, `${scenario.id} clocks should count down`);
      previousClock = currentClock;
    }
  }
});

test('the featured snap preserves the original famous-play situation', () => {
  for (const scenario of drives) {
    const featured = scenario.drive.snaps[scenario.drive.featuredSnap];
    const original = scenario.plays[0];
    for (const key of ['clock', 'down', 'togo', 'yl']) {
      assert.equal(featured[key], original[key], `${scenario.id} featured ${key}`);
    }
  }
});

test('historical scoring targets update the correct team score', () => {
  const expected = {
    'helmet-catch': [14, 17],
    'fourth-and-26': [21, 17],
    'goal-line-interception': [28, 31],
    'super-bowl-li-comeback': [28, 28],
    'minneapolis-miracle': [29, 24]
  };

  for (const scenario of drives) {
    let home = scenario.homeScore;
    let away = scenario.awayScore;
    const points = 6 + scenario.drive.postTouchdownPoints;
    if (scenario.offenseCode === scenario.homeCode) home += points;
    else if (scenario.offenseCode === scenario.awayCode) away += points;
    else assert.fail(`${scenario.id} offense is not a home or away team`);
    assert.deepEqual([home, away], expected[scenario.id], `${scenario.id} final score`);
  }
  const eagles = drives.find(scenario => scenario.id === 'fourth-and-26');
  assert.deepEqual([eagles.homeScore + 3, eagles.awayScore], [17, 17]);
});
