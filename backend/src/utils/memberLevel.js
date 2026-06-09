// 会员等级阈值（按等级从高到低排列，便于自顶向下匹配）
const LEVEL_THRESHOLDS = [
  { level: 'PLATINUM', min: 5000 },
  { level: 'GOLD', min: 2000 },
  { level: 'SILVER', min: 500 },
  { level: 'NORMAL', min: 0 },
];

// 等级排序值，用于判定升降级
const LEVEL_ORDER = {
  NORMAL: 0,
  SILVER: 1,
  GOLD: 2,
  PLATINUM: 3,
};

/**
 * 根据当前总积分计算等级
 * @param {number} points 会员总积分
 * @returns {'NORMAL'|'SILVER'|'GOLD'|'PLATINUM'}
 */
function calculateLevel(points) {
  const safePoints = Number.isFinite(points) ? Math.max(0, Math.floor(points)) : 0;
  for (const item of LEVEL_THRESHOLDS) {
    if (safePoints >= item.min) {
      return item.level;
    }
  }
  return 'NORMAL';
}

/**
 * 比较两个等级，返回升降级方向
 * @param {string} previousLevel
 * @param {string} nextLevel
 * @returns {'UP'|'DOWN'|'SAME'}
 */
function compareLevel(previousLevel, nextLevel) {
  const prev = LEVEL_ORDER[previousLevel] ?? 0;
  const next = LEVEL_ORDER[nextLevel] ?? 0;
  if (next > prev) return 'UP';
  if (next < prev) return 'DOWN';
  return 'SAME';
}

module.exports = {
  LEVEL_THRESHOLDS,
  LEVEL_ORDER,
  calculateLevel,
  compareLevel,
};
