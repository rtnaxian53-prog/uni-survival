const { SAMPLE_NOTE, analyzeNotes } = require('../../utils/study');

Page({
  data: {
    rawText: SAMPLE_NOTE,
    tab: 'keypoints',
    result: null,
  },

  onLoad() {
    this.setData({ result: analyzeNotes(SAMPLE_NOTE) });
  },

  onTextInput(e) {
    this.setData({ rawText: e.detail.value });
  },

  onLoadSample() {
    this.setData({ rawText: SAMPLE_NOTE, result: analyzeNotes(SAMPLE_NOTE) });
  },

  onAnalyze() {
    if (!this.data.rawText.trim()) {
      wx.showToast({ title: '请先粘贴课件文字', icon: 'none' });
      return;
    }
    this.setData({ result: analyzeNotes(this.data.rawText) });
    wx.showToast({ title: '提炼完成', icon: 'success' });
  },

  onTab(e) {
    this.setData({ tab: e.currentTarget.dataset.tab });
  },

  onFlipCard(e) {
    const idx = e.currentTarget.dataset.idx;
    const key = `result.flashcards[${idx}].flipped`;
    this.setData({ [key]: !this.data.result.flashcards[idx].flipped });
  },

  onToggleQuestion(e) {
    const idx = e.currentTarget.dataset.idx;
    const key = `result.questions[${idx}].open`;
    this.setData({ [key]: !this.data.result.questions[idx].open });
  },

  onCopyResult() {
    if (!this.data.result) return;
    const txt = this.data.result.keyPoints
      .map((s) => `【${s.chapter}】\n${s.points.map((p) => '• ' + p).join('\n')}`)
      .join('\n\n');
    wx.setClipboardData({
      data: txt,
      success: () => wx.showToast({ title: '已复制考点', icon: 'success' }),
    });
  },
});
