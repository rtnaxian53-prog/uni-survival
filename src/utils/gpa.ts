import { CourseItem, GpaScaleId } from '../types';

export interface GpaScaleConfig {
  id: GpaScaleId;
  name: string;
  maxGpa: number;
  description: string;
  scoreToGpa: (score: number) => number;
}

export const GPA_SCALES: Record<GpaScaleId, GpaScaleConfig> = {
  standard4: {
    id: 'standard4',
    name: '标准 4.0 制',
    maxGpa: 4.0,
    description: '90+=4.0, 80+=3.0, 70+=2.0, 60+=1.0, <60=0',
    scoreToGpa: (s) => {
      if (s >= 90) return 4.0;
      if (s >= 80) return 3.0;
      if (s >= 70) return 2.0;
      if (s >= 60) return 1.0;
      return 0;
    },
  },
  pku4: {
    id: 'pku4',
    name: '北大 4.0 分段制',
    maxGpa: 4.0,
    description: '90+=4.0, 85+=3.7, 82+=3.3, 78+=3.0, 75+=2.7, 72+=2.3, 68+=2.0, 64+=1.5, 60+=1.0',
    scoreToGpa: (s) => {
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
  ustc43: {
    id: 'ustc43',
    name: '中科大 4.3 制',
    maxGpa: 4.3,
    description: '95+=4.3, 90+=4.0, 85+=3.7, 82+=3.3, 78+=3.0, 75+=2.7, 72+=2.3, 68+=2.0, 65+=1.7, 64=1.5, 61+=1.3, 60=1.0',
    scoreToGpa: (s) => {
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
    name: '高校通用 5.0 制',
    maxGpa: 5.0,
    description: '60分以上：绩点 = (分数 - 50) / 10；不及格为 0',
    scoreToGpa: (s) => {
      if (s < 60) return 0;
      return Math.min(5.0, Number(((s - 50) / 10).toFixed(2)));
    },
  },
};

export interface GpaSummary {
  totalCredits: number;
  passedCredits: number;
  failedCount: number;
  weightedAvgScore: number;
  gpa: number;
  maxGpa: number;
}

export function calculateGpaSummary(courses: CourseItem[], scaleId: GpaScaleId): GpaSummary {
  const scale = GPA_SCALES[scaleId];
  if (courses.length === 0) {
    return {
      totalCredits: 0,
      passedCredits: 0,
      failedCount: 0,
      weightedAvgScore: 0,
      gpa: 0,
      maxGpa: scale.maxGpa,
    };
  }

  let totalCredits = 0;
  let passedCredits = 0;
  let failedCount = 0;
  let scoreSum = 0;
  let gpaSum = 0;

  for (const c of courses) {
    const credit = Math.max(0, Number(c.credit) || 0);
    const score = Math.max(0, Math.min(100, Number(c.score) || 0));
    totalCredits += credit;
    if (score >= 60) {
      passedCredits += credit;
    } else {
      failedCount += 1;
    }
    scoreSum += score * credit;
    gpaSum += scale.scoreToGpa(score) * credit;
  }

  return {
    totalCredits: Number(totalCredits.toFixed(1)),
    passedCredits: Number(passedCredits.toFixed(1)),
    failedCount,
    weightedAvgScore: totalCredits > 0 ? Number((scoreSum / totalCredits).toFixed(2)) : 0,
    gpa: totalCredits > 0 ? Number((gpaSum / totalCredits).toFixed(3)) : 0,
    maxGpa: scale.maxGpa,
  };
}

/**
 * 反推期末卷面最低分
 * finalScore * finalWeight + regularScore * (1 - finalWeight) >= targetScore
 */
export function calcRequiredFinalScore(
  regularScore: number,
  regularWeightPercent: number,
  targetScore = 60
): { required: number; status: 'safe' | 'possible' | 'impossible' } {
  const wReg = Math.max(0, Math.min(99, regularWeightPercent)) / 100;
  const wFinal = 1 - wReg;
  const required = (targetScore - regularScore * wReg) / wFinal;
  const rounded = Math.ceil(required * 10) / 10;

  if (rounded <= 0) return { required: 0, status: 'safe' };
  if (rounded > 100) return { required: rounded, status: 'impossible' };
  return { required: rounded, status: 'possible' };
}

/**
 * 反推目标 GPA 所需的剩余课程平均绩点
 */
export function calcRequiredFutureGpa(
  currentGpa: number,
  completedCredits: number,
  remainingCredits: number,
  targetGpa: number,
  maxGpa: number
): { requiredGpa: number; achievable: boolean } {
  if (remainingCredits <= 0) {
    return { requiredGpa: 0, achievable: currentGpa >= targetGpa };
  }
  const totalCredits = completedCredits + remainingCredits;
  const requiredGpa = (targetGpa * totalCredits - currentGpa * completedCredits) / remainingCredits;
  return {
    requiredGpa: Number(requiredGpa.toFixed(3)),
    achievable: requiredGpa <= maxGpa && requiredGpa >= 0,
  };
}

export const DEFAULT_COURSES: CourseItem[] = [
  { id: 'c1', name: '高等数学（上）', credit: 5, score: 86, type: '必修', semester: '大一上' },
  { id: 'c2', name: '大学英语（一）', credit: 3, score: 82, type: '必修', semester: '大一上' },
  { id: 'c3', name: '程序设计基础', credit: 4, score: 93, type: '专业核心', semester: '大一上' },
  { id: 'c4', name: '线性代数', credit: 3, score: 78, type: '必修', semester: '大一下' },
  { id: 'c5', name: '数据结构与算法', credit: 4, score: 89, type: '专业核心', semester: '大二上' },
  { id: 'c6', name: '近代史纲要', credit: 2, score: 84, type: '选修', semester: '大一下' },
];
