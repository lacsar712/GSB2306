const LEVEL_THRESHOLDS = [
  { min: 5000, level: 'PLATINUM' },
  { min: 2000, level: 'GOLD' },
  { min: 500, level: 'SILVER' },
  { min: 0, level: 'NORMAL' },
];

const LEVEL_LABELS = {
  NORMAL: '普通会员',
  SILVER: '白银会员',
  GOLD: '黄金会员',
  PLATINUM: '铂金会员',
};

function calculateLevel(points) {
  for (const { min, level } of LEVEL_THRESHOLDS) {
    if (points >= min) return level;
  }
  return 'NORMAL';
}

function getLevelLabel(level) {
  return LEVEL_LABELS[level] || level;
}

module.exports = { calculateLevel, getLevelLabel };
