window.POV_BASEBALL_RULES = Object.freeze({
  isWalkOff({ half, inning, battingTeam, homeTeam, homeScore, awayScore }) {
    return half === 'bottom'
      && inning >= 9
      && battingTeam === homeTeam
      && homeScore > awayScore;
  }
});
