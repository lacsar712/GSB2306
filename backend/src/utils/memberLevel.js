const LEVEL_THRESHOLDS = [
  { min: 0, max: 499, level: 'NORMAL' },
  { min: 500, max: 1999, level: 'SILVER' },
  { min: 2000, max: 4999, level: 'GOLD' },
  { min: 5000, max: Infinity, level: 'PLATINUM' },
];

const LEVEL_RANK = {
  NORMAL: 0,
  SILVER: 1,
  GOLD: 2,
  PLATINUM: 3,
};

function calculateLevel(points) {
  if (typeof points !== 'number' || points < 0) {
    return 'NORMAL';
  }
  const matched = LEVEL_THRESHOLDS.find(t => points >= t.min && points <= t.max);
  return matched ? matched.level : 'NORMAL';
}

function compareLevel(oldLevel, newLevel) {
  const oldRank = LEVEL_RANK[oldLevel] ?? -1;
  const newRank = LEVEL_RANK[newLevel] ?? -1;
  if (newRank > oldRank) return 'up';
  if (newRank < oldRank) return 'down';
  return 'same';
}

module.exports = {
  calculateLevel,
  compareLevel,
  LEVEL_THRESHOLDS,
  LEVEL_RANK,
};
