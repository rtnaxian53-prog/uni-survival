const GPA_SCALES = {
  pku4: {
    id: 'pku4',
    name: '北大 4.0 分段',
    maxGpa: 4.0,
    scoreToGpa(s) {
      if (s >= 90) return 4.0;
      if (s >= 85) return 3.7;
      if (s >= 82) return 3.3;
      if (s >= 78) return 3.0;
      if (s >= 75) return 2.7;
      if (s >= 72) return 2.3;
      if (s >= 68) return 2.0;
      if (s >= 64) return 1.5;
      if (s >= 60) return 1.0;
      return 0;
    },
  },
  standard4: {
    id: 'standard4',
    name: '标准 4.0 制',
    maxGpa: 4.0,
    scoreToGpa(s) {
      if (s >= 90) return 4.0;
      if (s >= 80) return 3.0;
      if (s >= 70) return 2.0;
      if (s >= 60) return 1.0;
      return 0;
    },
  },
  ustc43: {
    id: 'ustc43',
    name: '中科大 4.3 制',
    maxGpa: 4.3,
    scoreToGpa(s) {
      if (s >= 95) return 4.3;
      if (s >= 90) return 4.0;
      if (s >= 85) return 3.7;
      if (s >= 82) return 3.3;
      if (s >= 78) return 3.0;
      if (s >= 75) return 2.7;
      if (s >= 72) return 2.3;
      if (s >= 68) return 2.0;
      if (s >= 65) return 1.7;
      if (s >= 64) return 1.5;
      if (s >= 61) return 1.3;
      if (s >= 60) return 1.0;
      return 0;
    },
  },
  scale5: {
    id: 'scale5',
    name: '通用 5.0 制',
    maxGpa: 5.0,
    scoreToGpa(s) {
      if (s < 60) return 0;
      return Math.min(5.0, Number(((s - 50) / 10).toFixed(2)));
    },
  },
};

const DEFAULT_COURSES = [
  { id: 'c1', name: '高等数学（上）', credit: 5, score: 86 },
  { id: 'c2', name: '大学英语（一）', credit: 3, score: 82 },
  { id: 'c3', name: '程序设计基础', credit: 4, score: 93 },
  { id: 'c4', name: '线性代数', credit: 3, score: 78 },
  { id: 'c5', name: '数据结构与算法', credit: 4, score: 89 },
];

function calculateSummary(courses, scaleId) {
  const scale = GPA_SCALES[scaleId] || GPA_SCALES.pku4;
  let totalCredits = 0;
  let failedCount = 0;
  let scoreSum = 0;
  let gpaSum = 0;

  courses.forEach((c) => {
    const credit = Math.max(0, Number(c.credit) || 0);
    const score = Math.max(0, Math.min(100, Number(c.score) || 0));
    totalCredits += credit;
    if (score < 60) failedCount += 1;
    scoreSum += score * credit;
    gpaSum += scale.scoreToGpa(score) * credit;
  });

  return {
    totalCredits: totalCredits.toFixed(1),
    failedCount,
    weightedAvg: totalCredits > 0 ? (scoreSum / totalCredits).toFixed(2) : '0.00',
    gpa: totalCredits > 0 ? (gpaSum / totalCredits).toFixed(3) : '0.000',
    maxGpa: scale.maxGpa.toFixed(1),
  };
}

function calcPassFinal(regularScore, regularWeight, targetScore) {
  const wReg = Math.max(0, Math.min(99, Number(regularWeight) || 30)) / 100;
  const wFinal = 1 - wReg;
  const req = ((Number(targetScore) || 60) - (Number(regularScore) || 0) * wReg) / wFinal;
  const rounded = Math.ceil(req * 10) / 10;
  if (rounded <= 0) return { text: '平时分已稳过，正常参加考试即可！', level: 'safe' };
  if (rounded > 100) return { text: `理论需考 ${rounded} 分（超100分），建议尽快补交平时作业！`, level: 'danger' };
  return { text: `期末卷面至少考 ${rounded} 分（卷面占比 ${Math.round(wFinal * 100)}%）`, level: 'warn' };
}

module.exports = {
  GPA_SCALES,
  DEFAULT_COURSES,
  calculateSummary,
  calcPassFinal,
};
