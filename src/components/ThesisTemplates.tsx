import React, { useMemo, useState } from 'react';
import { BookMarked, Check, Copy, Download, FileText, Quote } from 'lucide-react';
import { generateThesisDocx, ThesisConfig } from '../utils/docGenerators';

const THESIS_OPTIONS: {
  id: ThesisConfig['templateId'];
  name: string;
  tag: string;
  desc: string;
}[] = [
  {
    id: 'bachelor',
    name: '本科毕业论文（通用国标版）',
    tag: '最常用',
    desc: '含封面、中英文摘要、绪论至总结完整五章结构、参考文献与致谢，宋体小四 1.5 倍行距。',
  },
  {
    id: 'proposal',
    name: '毕业论文开题报告模板',
    tag: '大四上必备',
    desc: '涵盖选题意义、文献综述、技术路线、进度安排与主要参考文献六大模块。',
  },
  {
    id: 'course',
    name: '专业课 / 思政课程论文模板',
    tag: '期末结课',
    desc: '轻量学术结构，适配大多数公共课与专业课期末 3000~5000 字课程论文。',
  },
  {
    id: 'lab',
    name: '理工科综合实验报告模板',
    tag: '实验周',
    desc: '含实验目的、环境器材、原理步骤、数据记录与误差分析、思考题解答规范排版。',
  },
];

export const ThesisTemplates: React.FC = () => {
  const [selectedId, setSelectedId] = useState<ThesisConfig['templateId']>('bachelor');
  const [school, setSchool] = useState('某某大学');
  const [title, setTitle] = useState('基于深度学习的大学生自主学习辅助系统设计与实现');
  const [major, setMajor] = useState('计算机科学与技术');
  const [author, setAuthor] = useState('张明');
  const [studentId, setStudentId] = useState('2023010101');
  const [advisor, setAdvisor] = useState('李教授');
  const [downloading, setDownloading] = useState(false);

  // GB/T 7714 Reference generator
  const [refType, setRefType] = useState<'J' | 'M' | 'C' | 'D'>('J');
  const [refAuthor, setRefAuthor] = useState('张三, 李四');
  const [refTitle, setRefTitle] = useState('基于大语言模型的高校智慧教学研究');
  const [refSource, setRefSource] = useState('计算机教育');
  const [refYear, setRefYear] = useState('2025');
  const [refVol, setRefVol] = useState('12(3)');
  const [refPages, setRefPages] = useState('45-52');
  const [copiedRef, setCopiedRef] = useState(false);

  const formattedRef = useMemo(() => {
    const a = refAuthor.trim() || '作者';
    const t = refTitle.trim() || '文献题名';
    const s = refSource.trim() || '出版物名称';
    const y = refYear.trim() || '2025';
    if (refType === 'J') {
      return `[1] ${a}. ${t}[J]. ${s}, ${y}${refVol ? `, ${refVol}` : ''}${refPages ? `: ${refPages}` : ''}.`;
    }
    if (refType === 'M') {
      return `[1] ${a}. ${t}[M]. ${s}, ${y}${refPages ? `: ${refPages}` : ''}.`;
    }
    if (refType === 'C') {
      return `[1] ${a}. ${t}[C]//${s}, ${y}${refPages ? `: ${refPages}` : ''}.`;
    }
    return `[1] ${a}. ${t}[D]. ${s}, ${y}.`;
  }, [refType, refAuthor, refTitle, refSource, refYear, refVol, refPages]);

  const handleDownload = async () => {
    setDownloading(true);
    try {
      const blob = await generateThesisDocx({
        templateId: selectedId,
        title,
        school,
        major,
        author,
        studentId,
        advisor,
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${title || '论文模板'}.docx`;
      a.click();
      URL.revokeObjectURL(url);
    } finally {
      setDownloading(false);
    }
  };

  const copyRef = async () => {
    await navigator.clipboard.writeText(formattedRef);
    setCopiedRef(true);
    setTimeout(() => setCopiedRef(false), 1800);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">论文模板与国标参考文献工具</h2>
        <p className="mt-1 text-sm text-slate-500">
          填写封面信息后一键导出真实可编辑的规范 Word（.docx）文档，附带 GB/T 7714 参考文献格式生成器
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Template selection */}
        <div className="space-y-3 lg:col-span-5">
          {THESIS_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              onClick={() => setSelectedId(opt.id)}
              className={`w-full rounded-xl border p-4 text-left transition ${
                selectedId === opt.id
                  ? 'border-blue-500 bg-blue-50/50 ring-1 ring-blue-500'
                  : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 font-semibold text-slate-900">
                  <FileText className="h-4 w-4 text-blue-600" />
                  {opt.name}
                </span>
                <span className="rounded-full bg-blue-100 px-2 py-0.5 text-[11px] font-medium text-blue-700">
                  {opt.tag}
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{opt.desc}</p>
            </button>
          ))}
        </div>

        {/* Right: Cover info & download */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-7">
          <div className="flex items-center gap-2 text-base font-bold text-slate-900">
            <BookMarked className="h-5 w-5 text-blue-600" />
            预填封面信息并生成标准 Word 文档
          </div>
          <p className="mt-1 text-xs text-slate-500">
            导出后在 Word / WPS 中可直接更新目录，已预置国标标题层级与首行缩进。
          </p>

          <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <label className="block text-xs text-slate-600 sm:col-span-2">
              论文 / 报告题目
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
              />
            </label>
            <label className="block text-xs text-slate-600">
              学校名称
              <input
                type="text"
                value={school}
                onChange={(e) => setSchool(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
              />
            </label>
            <label className="block text-xs text-slate-600">
              学院 / 专业
              <input
                type="text"
                value={major}
                onChange={(e) => setMajor(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
              />
            </label>
            <label className="block text-xs text-slate-600">
              作者姓名
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
              />
            </label>
            <label className="block text-xs text-slate-600">
              学号
              <input
                type="text"
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
              />
            </label>
            <label className="block text-xs text-slate-600 sm:col-span-2">
              指导教师
              <input
                type="text"
                value={advisor}
                onChange={(e) => setAdvisor(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
              />
            </label>
          </div>

          <div className="mt-5 flex items-center justify-end">
            <button
              onClick={handleDownload}
              disabled={downloading}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white shadow-xs hover:bg-blue-700 disabled:opacity-60"
            >
              <Download className="h-4 w-4" />
              {downloading ? '正在生成 .docx...' : '生成并下载 Word 模板 (.docx)'}
            </button>
          </div>
        </div>
      </div>

      {/* GB/T 7714 Reference Generator */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-base font-bold text-slate-900">
            <Quote className="h-5 w-5 text-indigo-600" />
            GB/T 7714 参考文献格式一键生成器
          </div>
          <div className="flex gap-1.5">
            {[
              { id: 'J', label: '期刊 [J]' },
              { id: 'M', label: '专著/教材 [M]' },
              { id: 'C', label: '会议论文 [C]' },
              { id: 'D', label: '学位论文 [D]' },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setRefType(t.id as 'J' | 'M' | 'C' | 'D')}
                className={`rounded-lg px-2.5 py-1 text-xs font-medium ${
                  refType === t.id
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          <input
            type="text"
            value={refAuthor}
            onChange={(e) => setRefAuthor(e.target.value)}
            placeholder="作者（逗号分隔）"
            className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm"
          />
          <input
            type="text"
            value={refTitle}
            onChange={(e) => setRefTitle(e.target.value)}
            placeholder="文献题名"
            className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm sm:col-span-2"
          />
          <input
            type="text"
            value={refSource}
            onChange={(e) => setRefSource(e.target.value)}
            placeholder={refType === 'M' ? '出版地: 出版社' : refType === 'D' ? '授予单位' : '期刊/会议名'}
            className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm"
          />
          <input
            type="text"
            value={refYear}
            onChange={(e) => setRefYear(e.target.value)}
            placeholder="年份"
            className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm"
          />
          <input
            type="text"
            value={refType === 'J' ? refVol : refPages}
            onChange={(e) => (refType === 'J' ? setRefVol(e.target.value) : setRefPages(e.target.value))}
            placeholder={refType === 'J' ? '卷(期) 如 12(3)' : '起止页码 如 15-28'}
            className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm"
          />
        </div>

        <div className="mt-4 flex flex-col gap-3 rounded-lg bg-slate-50 p-3.5 sm:flex-row sm:items-center sm:justify-between">
          <code className="text-sm text-slate-800">{formattedRef}</code>
          <button
            onClick={copyRef}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-800"
          >
            {copiedRef ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
            {copiedRef ? '已复制' : '复制规范引用'}
          </button>
        </div>
      </div>
    </div>
  );
};
