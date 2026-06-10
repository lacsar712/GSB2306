const LEVEL_THRESHOLDS = [
  { level: 'PLATINUM', minPoints: 5000 },
  { level: 'GOLD', minPoints: 2000 },
  { level: 'SILVER', minPoints: 500 },
  { level: 'NORMAL', minPoints: 0 }
];

const LEVEL_ORDER = {
  NORMAL: 0,
  SILVER: 1,
  GOLD: 2,
  PLATINUM: 3
};

const calculateLevel = (points) => {
  const safePoints = Math.max(0, Math.floor(points || 0));
  for (const threshold of LEVEL_THRESHOLDS) {
    if (safePoints >= threshold.minPoints) {
      return threshold.level;
    }
  }
  return 'NORMAL';
};

const compareLevel = (oldLevel, newLevel) => {
  const oldOrder = LEVEL_ORDER[oldLevel] ?? 0;
  const newOrder = LEVEL_ORDER[newLevel] ?? 0;
  if (newOrder > oldOrder) return 'upgrade';
  if (newOrder < oldOrder) return 'downgrade';
  return 'none';
};

const getLevelLabel = (level) => {
  const labels = {
    NORMAL: '普通会员',
    SILVER: '白银会员',
    GOLD: '黄金会员',
    PLATINUM: '铂金会员'
  };
  return labels[level] || level;
};

module.exports = {
  calculateLevel,
  compareLevel,
  getLevelLabel,
  LEVEL_THRESHOLDS,
  LEVEL_ORDER
};
