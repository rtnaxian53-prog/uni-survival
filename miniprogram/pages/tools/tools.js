const { PPT_CATALOG, THESIS_CATALOG } = require('../../utils/templates');

Page({
  data: {
    tab: 'ppt',
    pptList: PPT_CATALOG,
    thesisList: THESIS_CATALOG,
    refType: 'J',
    refAuthor: '张三, 李四',
    refTitle: '基于大语言模型的高校智慧教学研究',
    refSource: '计算机教育',
    refYear: '2025',
    refExtra: '12(3): 45-52',
    formattedRef: '',
    cajCmd: 'git clone https://github.com/caj2pdf/caj2pdf.git\ncd caj2pdf && pip install -r requirements.txt\npython caj2pdf convert 论文.caj -o 输出.pdf',
  },

  onLoad() {
    this.buildRef();
  },

  onTab(e) {
    this.setData({ tab: e.currentTarget.dataset.tab });
  },

  onRefType(e) {
    this.setData({ refType: e.currentTarget.dataset.type }, () => this.buildRef());
  },

  onRefInput(e) {
    const key = e.currentTarget.dataset.key;
    this.setData({ [key]: e.detail.value }, () => this.buildRef());
  },

  buildRef() {
    const { refType, refAuthor, refTitle, refSource, refYear, refExtra } = this.data;
    const a = (refAuthor || '作者').trim();
    const t = (refTitle || '文献题名').trim();
    const s = (refSource || '出处').trim();
    const y = (refYear || '2025').trim();
    const ex = (refExtra || '').trim();
    let out = '';
    if (refType === 'J') out = `[1] ${a}. ${t}[J]. ${s}, ${y}${ex ? ', ' + ex : ''}.`;
    else if (refType === 'M') out = `[1] ${a}. ${t}[M]. ${s}, ${y}${ex ? ': ' + ex : ''}.`;
    else if (refType === 'C') out = `[1] ${a}. ${t}[C]//${s}, ${y}${ex ? ': ' + ex : ''}.`;
    else out = `[1] ${a}. ${t}[D]. ${s}, ${y}.`;
    this.setData({ formattedRef: out });
  },

  onCopyText(e) {
    const text = e.currentTarget.dataset.text;
    wx.setClipboardData({
      data: text,
      success: () => wx.showToast({ title: '已复制到剪贴板', icon: 'success' }),
    });
  },
});
