const { GPA_SCALES, DEFAULT_COURSES, calculateSummary, calcPassFinal } = require('../../utils/gpa');

const STORAGE_KEY = 'unisurvival_mp_courses_v1';

Page({
  data: {
    scaleId: 'pku4',
    scaleList: Object.keys(GPA_SCALES).map((k) => GPA_SCALES[k]),
    courses: [],
    summary: { gpa: '0.000', maxGpa: '4.0', weightedAvg: '0.00', totalCredits: '0.0', failedCount: 0 },
    regWeight: 30,
    regScore: 80,
    targetScore: 60,
    passResult: { text: '', level: 'warn' },
    newName: '',
    newCredit: '3',
    newScore: '85',
  },

  onLoad() {
    let saved = DEFAULT_COURSES;
    try {
      const raw = wx.getStorageSync(STORAGE_KEY);
      if (Array.isArray(raw) && raw.length > 0) saved = raw;
    } catch (e) {}
    this.updateCourses(saved);
    this.recalcPass();
  },

  updateCourses(courses) {
    const summary = calculateSummary(courses, this.data.scaleId);
    this.setData({ courses, summary });
    try {
      wx.setStorageSync(STORAGE_KEY, courses);
    } catch (e) {}
  },

  onSelectScale(e) {
    const scaleId = e.currentTarget.dataset.id;
    const summary = calculateSummary(this.data.courses, scaleId);
    this.setData({ scaleId, summary });
  },

  onPassInput(e) {
    const field = e.currentTarget.dataset.field;
    this.setData({ [field]: e.detail.value }, () => this.recalcPass());
  },

  recalcPass() {
    const passResult = calcPassFinal(this.data.regScore, this.data.regWeight, this.data.targetScore);
    this.setData({ passResult });
  },

  onFormInput(e) {
    const field = e.currentTarget.dataset.field;
    this.setData({ [field]: e.detail.value });
  },

  onAddCourse() {
    if (!this.data.newName.trim()) {
      wx.showToast({ title: '请输入课程名', icon: 'none' });
      return;
    }
    const item = {
      id: `c_${Date.now()}`,
      name: this.data.newName.trim(),
      credit: Math.max(0.5, Number(this.data.newCredit) || 1),
      score: Math.max(0, Math.min(100, Number(this.data.newScore) || 0)),
    };
    this.updateCourses([item].concat(this.data.courses));
    this.setData({ newName: '' });
  },

  onDeleteCourse(e) {
    const id = e.currentTarget.dataset.id;
    const next = this.data.courses.filter((c) => c.id !== id);
    this.updateCourses(next);
  },

  onResetDemo() {
    this.updateCourses(DEFAULT_COURSES);
    wx.showToast({ title: '已恢复示例成绩单', icon: 'success' });
  },
});
