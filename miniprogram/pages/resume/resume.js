const { RESUME_TEMPLATES } = require('../../utils/templates');

Page({
  data: {
    templates: RESUME_TEMPLATES,
    selectedId: RESUME_TEMPLATES[0].id,
    accent: RESUME_TEMPLATES[0].accent,
    form: Object.assign({}, RESUME_TEMPLATES[0].data),
    photoPath: '',
    showPhoto: true,
    photoShape: 'rect',
  },

  onSelectTpl(e) {
    const id = e.currentTarget.dataset.id;
    const found = RESUME_TEMPLATES.find((t) => t.id === id);
    if (!found) return;
    this.setData({
      selectedId: found.id,
      accent: found.accent,
      form: Object.assign({}, found.data),
    });
  },

  onChoosePhoto() {
    wx.chooseMedia({
      count: 1,
      mediaType: ['image'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        const tempPath = res.tempFiles && res.tempFiles[0] && res.tempFiles[0].tempFilePath;
        if (tempPath) {
          this.setData({ photoPath: tempPath, showPhoto: true });
          wx.showToast({ title: '证件照已嵌入', icon: 'success' });
        }
      },
    });
  },

  onClearPhoto() {
    this.setData({ photoPath: '' });
  },

  onTogglePhoto() {
    this.setData({ showPhoto: !this.data.showPhoto });
  },

  onShape(e) {
    this.setData({ photoShape: e.currentTarget.dataset.shape });
  },

  onField(e) {
    const key = e.currentTarget.dataset.key;
    this.setData({ [`form.${key}`]: e.detail.value });
  },

  onCopyResume() {
    const f = this.data.form;
    const text = `${f.name}\n${f.title}\n${f.contact}\n\n【教育背景】\n${f.school}\n${f.gpa}\n\n【核心经历】\n${f.expTitle}\n${f.expDesc}\n\n【专业技能】\n${f.skills}\n\n【荣誉奖项】\n${f.awards}`;
    wx.setClipboardData({
      data: text,
      success: () => wx.showToast({ title: '已复制简历全文', icon: 'success' }),
    });
  },
});
