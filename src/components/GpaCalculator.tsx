import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Calculator,
  CheckCircle2,
  Plus,
  RotateCcw,
  ShieldAlert,
  Target,
  Trash2,
  TrendingUp,
} from 'lucide-react';
import { CourseItem, GpaScaleId } from '../types';
import {
  calcRequiredFinalScore,
  calcRequiredFutureGpa,
  calculateGpaSummary,
  DEFAULT_COURSES,
  GPA_SCALES,
} from '../utils/gpa';

const STORAGE_KEY = 'unisurvival_gpa_courses_v1';

export const GpaCalculator: React.FC = () => {
  const [scaleId, setScaleId] = useState<GpaScaleId>('pku4');
  const [courses, setCourses] = useState<CourseItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : DEFAULT_COURSES;
    } catch {
      return DEFAULT_COURSES;
    }
  });

  // New course form
  const [newName, setNewName] = useState('');
  const [newCredit, setNewCredit] = useState('3');
  const [newScore, setNewScore] = useState('85');
  const [newType, setNewType] = useState<CourseItem['type']>('必修');
  const [newSemester, setNewSemester] = useState('大二下');

  // Pass-line reverse calc
  const [regularScore, setRegularScore] = useState(80);
  const [regularWeight, setRegularWeight] = useState(30);
  const [targetCourseScore, setTargetCourseScore] = useState(60);

  // Target GPA reverse calc
  const [remainingCredits, setRemainingCredits] = useState(20);
  const [targetGpa, setTargetGpa] = useState(3.6);

  // Fail / retake impact simulator
  const [simCourseId, setSimCourseId] = useState<string>('');
  const [simScore, setSimScore] = useState<number>(55);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(courses));
    } catch {
      // ignore storage quota errors
    }
  }, [courses]);

  const summary = useMemo(() => calculateGpaSummary(courses, scaleId), [courses, scaleId]);
  const currentScale = GPA_SCALES[scaleId];

  const passCalc = useMemo(
    () => calcRequiredFinalScore(regularScore, regularWeight, targetCourseScore),
    [regularScore, regularWeight, targetCourseScore]
  );

  const futureGpaCalc = useMemo(
    () =>
      calcRequiredFutureGpa(
        summary.gpa,
        summary.totalCredits,
        remainingCredits,
        targetGpa,
        currentScale.maxGpa
      ),
    [summary.gpa, summary.totalCredits, remainingCredits, targetGpa, currentScale.maxGpa]
  );

  const simSummary = useMemo(() => {
    if (!simCourseId) return null;
    const simulated = courses.map((c) => (c.id === simCourseId ? { ...c, score: simScore } : c));
    return calculateGpaSummary(simulated, scaleId);
  }, [courses, simCourseId, simScore, scaleId]);

  const handleAddCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const item: CourseItem = {
      id: `c_${Date.now()}`,
      name: newName.trim(),
      credit: Math.max(0.5, Number(newCredit) || 1),
      score: Math.max(0, Math.min(100, Number(newScore) || 0)),
      type: newType,
      semester: newSemester.trim() || '本学期',
    };
    setCourses((prev) => [item, ...prev]);
    setNewName('');
  };

  const handleUpdateScore = (id: string, score: number) => {
    setCourses((prev) =>
      prev.map((c) => (c.id === id ? { ...c, score: Math.max(0, Math.min(100, score)) } : c))
    );
  };

  const handleDelete = (id: string) => {
    setCourses((prev) => prev.filter((c) => c.id !== id));
    if (simCourseId === id) setSimCourseId('');
  };

  const handleResetDemo = () => {
    setCourses(DEFAULT_COURSES);
    setSimCourseId('');
  };

  return (
    <div className="space-y-6">
      {/* Header & Scale selector */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">绩点（GPA）与挂科测算</h2>
          <p className="mt-1 text-sm text-slate-500">
            支持国内主流高校绩点算法、期末卷面保命分反推、保研目标 GPA 测算与挂科影响模拟（数据仅存本地）
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {(Object.keys(GPA_SCALES) as GpaScaleId[]).map((id) => (
            <button
              key={id}
              onClick={() => setScaleId(id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                scaleId === id
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {GPA_SCALES[id].name}
            </button>
          ))}
        </div>
      </div>

      {/* Summary KPI cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>当前总 GPA</span>
            <Calculator className="h-4 w-4 text-blue-600" />
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-3xl font-bold text-blue-600">{summary.gpa.toFixed(3)}</span>
            <span className="text-xs text-slate-400">/ {summary.maxGpa.toFixed(1)}</span>
          </div>
          <p className="mt-1 text-xs text-slate-400 truncate" title={currentScale.description}>
            {currentScale.name}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>加权平均分</span>
            <TrendingUp className="h-4 w-4 text-emerald-600" />
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-3xl font-bold text-slate-900">
              {summary.weightedAvgScore.toFixed(2)}
            </span>
            <span className="text-xs text-slate-400">分</span>
          </div>
          <p className="mt-1 text-xs text-slate-400">按学分加权统计</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>已修总学分</span>
            <CheckCircle2 className="h-4 w-4 text-indigo-600" />
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-3xl font-bold text-slate-900">{summary.passedCredits}</span>
            <span className="text-xs text-slate-400">/ {summary.totalCredits} 学分</span>
          </div>
          <p className="mt-1 text-xs text-slate-400">共 {courses.length} 门课程</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>挂科预警</span>
            <AlertTriangle
              className={`h-4 w-4 ${summary.failedCount > 0 ? 'text-rose-600' : 'text-emerald-600'}`}
            />
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span
              className={`text-3xl font-bold ${
                summary.failedCount > 0 ? 'text-rose-600' : 'text-emerald-600'
              }`}
            >
              {summary.failedCount}
            </span>
            <span className="text-xs text-slate-400">门不及格</span>
          </div>
          <p className="mt-1 text-xs text-slate-400">
            {summary.failedCount === 0 ? '全部通过，稳如泰山' : '建议尽快关注补考或重修'}
          </p>
        </div>
      </div>

      {/* Three interactive survival calculators */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* 1. 期末保命分反推 */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center gap-2 text-base font-semibold text-slate-900">
            <ShieldAlert className="h-5 w-5 text-amber-500" />
            期末保命分反推
          </div>
          <p className="mt-1 text-xs text-slate-500">算一算期末卷面至少考多少分才不挂科</p>

          <div className="mt-4 space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <label className="block text-xs text-slate-600">
                平时分占比 (%)
                <input
                  type="number"
                  min={0}
                  max={90}
                  value={regularWeight}
                  onChange={(e) => setRegularWeight(Number(e.target.value))}
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                />
              </label>
              <label className="block text-xs text-slate-600">
                当前平时分
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={regularScore}
                  onChange={(e) => setRegularScore(Number(e.target.value))}
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                />
              </label>
            </div>
            <label className="block text-xs text-slate-600">
              目标总评分数（及格线默认 60）
              <input
                type="number"
                min={60}
                max={100}
                value={targetCourseScore}
                onChange={(e) => setTargetCourseScore(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
              />
            </label>

            <div
              className={`rounded-lg p-3 text-sm ${
                passCalc.status === 'impossible'
                  ? 'bg-rose-50 text-rose-700'
                  : passCalc.status === 'safe'
                  ? 'bg-emerald-50 text-emerald-700'
                  : 'bg-amber-50 text-amber-800'
              }`}
            >
              {passCalc.status === 'safe' && (
                <span>平时分已经够稳了！卷面只要正常参加考试即可达标。</span>
              )}
              {passCalc.status === 'possible' && (
                <span>
                  期末卷面至少需要考 <strong className="text-lg">{passCalc.required}</strong> 分
                  （卷面占比 {100 - regularWeight}%）
                </span>
              )}
              {passCalc.status === 'impossible' && (
                <span>
                  理论需考 <strong>{passCalc.required}</strong> 分（超 100 分），建议联系老师补交平时作业！
                </span>
              )}
            </div>
          </div>
        </div>

        {/* 2. 目标 GPA 反推 */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center gap-2 text-base font-semibold text-slate-900">
            <Target className="h-5 w-5 text-blue-600" />
            保研/奖学金目标 GPA 反推
          </div>
          <p className="mt-1 text-xs text-slate-500">基于当前已修 {summary.totalCredits} 学分测算</p>

          <div className="mt-4 space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <label className="block text-xs text-slate-600">
                后续计划学分
                <input
                  type="number"
                  min={1}
                  max={200}
                  value={remainingCredits}
                  onChange={(e) => setRemainingCredits(Number(e.target.value))}
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                />
              </label>
              <label className="block text-xs text-slate-600">
                目标总 GPA
                <input
                  type="number"
                  step={0.05}
                  min={1}
                  max={currentScale.maxGpa}
                  value={targetGpa}
                  onChange={(e) => setTargetGpa(Number(e.target.value))}
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                />
              </label>
            </div>

            <div
              className={`rounded-lg p-3 text-sm ${
                futureGpaCalc.achievable
                  ? 'bg-blue-50 text-blue-800'
                  : 'bg-rose-50 text-rose-700'
              }`}
            >
              {futureGpaCalc.requiredGpa <= 0 ? (
                <span>你当前 GPA 已超过目标值，继续保持！</span>
              ) : futureGpaCalc.achievable ? (
                <span>
                  后续 {remainingCredits} 学分需保持平均绩点{' '}
                  <strong className="text-lg">{futureGpaCalc.requiredGpa}</strong>（满分{' '}
                  {currentScale.maxGpa}）
                </span>
              ) : (
                <span>
                  需要后续平均绩点达到 <strong>{futureGpaCalc.requiredGpa}</strong>，已超过满分{' '}
                  {currentScale.maxGpa}，建议通过重修低分高学分课程拉升。
                </span>
              )}
            </div>
          </div>
        </div>

        {/* 3. 挂科/重修影响模拟 */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center gap-2 text-base font-semibold text-slate-900">
            <AlertTriangle className="h-5 w-5 text-rose-500" />
            挂科 / 重修影响模拟
          </div>
          <p className="mt-1 text-xs text-slate-500">看看某门课考砸或重修提分后，总 GPA 变多少</p>

          <div className="mt-4 space-y-3">
            <label className="block text-xs text-slate-600">
              选择一门已录入课程
              <select
                value={simCourseId}
                onChange={(e) => setSimCourseId(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
              >
                <option value="">-- 请选择课程 --</option>
                {courses.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}（{c.credit}学分 · 当前 {c.score}分）
                  </option>
                ))}
              </select>
            </label>

            <label className="block text-xs text-slate-600">
              假设分数（如挂科填 55，重修填 85）
              <input
                type="number"
                min={0}
                max={100}
                value={simScore}
                onChange={(e) => setSimScore(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
              />
            </label>

            {simSummary ? (
              <div className="rounded-lg bg-slate-50 p-3 text-sm text-slate-700">
                模拟后 GPA：
                <strong className="mx-1 text-base text-slate-900">
                  {simSummary.gpa.toFixed(3)}
                </strong>
                <span
                  className={`font-semibold ${
                    simSummary.gpa - summary.gpa >= 0 ? 'text-emerald-600' : 'text-rose-600'
                  }`}
                >
                  ({simSummary.gpa - summary.gpa >= 0 ? '+' : ''}
                  {(simSummary.gpa - summary.gpa).toFixed(3)})
                </span>
              </div>
            ) : (
              <div className="rounded-lg bg-slate-50 p-3 text-xs text-slate-500">
                选择上方课程即可实时对比 GPA 变化幅度。
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Add course + Course list */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base font-semibold text-slate-900">成绩单明细（可直接改分实时计算）</h3>
          <button
            onClick={handleResetDemo}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs text-slate-600 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            恢复示例成绩单
          </button>
        </div>

        <form onSubmit={handleAddCourse} className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-6">
          <input
            type="text"
            placeholder="课程名称（如：概率论）"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            className="col-span-2 rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
            required
          />
          <input
            type="number"
            step="0.5"
            min="0.5"
            placeholder="学分"
            value={newCredit}
            onChange={(e) => setNewCredit(e.target.value)}
            className="rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
            required
          />
          <input
            type="number"
            min="0"
            max="100"
            placeholder="分数"
            value={newScore}
            onChange={(e) => setNewScore(e.target.value)}
            className="rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
            required
          />
          <select
            value={newType}
            onChange={(e) => setNewType(e.target.value as CourseItem['type'])}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
          >
            <option value="必修">必修</option>
            <option value="专业核心">专业核心</option>
            <option value="选修">选修</option>
          </select>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            <Plus className="h-4 w-4" />
            添加
          </button>
        </form>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-xs font-medium text-slate-500">
                <th className="py-2.5 pr-4">课程名称</th>
                <th className="py-2.5 px-3">类型</th>
                <th className="py-2.5 px-3">学分</th>
                <th className="py-2.5 px-3">成绩（可编辑）</th>
                <th className="py-2.5 px-3">单科绩点</th>
                <th className="py-2.5 pl-3 text-right">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {courses.map((c) => {
                const gp = currentScale.scoreToGpa(c.score);
                const isFail = c.score < 60;
                return (
                  <tr key={c.id} className="hover:bg-slate-50/70">
                    <td className="py-2.5 pr-4 font-medium text-slate-800">{c.name}</td>
                    <td className="py-2.5 px-3">
                      <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs text-slate-600">
                        {c.type}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-slate-600">{c.credit}</td>
                    <td className="py-2.5 px-3">
                      <input
                        type="number"
                        min={0}
                        max={100}
                        value={c.score}
                        onChange={(e) => handleUpdateScore(c.id, Number(e.target.value))}
                        className={`w-20 rounded-md border px-2 py-1 text-sm font-medium focus:outline-none ${
                          isFail
                            ? 'border-rose-300 bg-rose-50 text-rose-700'
                            : 'border-slate-200 bg-white text-slate-900 focus:border-blue-500'
                        }`}
                      />
                    </td>
                    <td className="py-2.5 px-3 font-semibold text-blue-600">{gp.toFixed(2)}</td>
                    <td className="py-2.5 pl-3 text-right">
                      <button
                        onClick={() => handleDelete(c.id)}
                        className="rounded-md p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                        title="删除课程"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
              {courses.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-sm text-slate-400">
                    暂无课程，请上方添加或点击“恢复示例成绩单”
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
