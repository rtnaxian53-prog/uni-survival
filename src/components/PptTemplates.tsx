import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Download,
  ExternalLink,
  Presentation,
  Search,
  Sparkles,
} from 'lucide-react';
import {
  GITHUB_OSS_CREDITS,
  PPT_CATEGORIES,
  PPT_TEMPLATES,
  PptCategory,
  PptTemplateMeta,
} from '../data/pptTemplates';
import { generatePptxFile } from '../utils/docGenerators';

const CoverPreview: React.FC<{ tpl: PptTemplateMeta }> = ({ tpl }) => {
  if (tpl.coverStyle === 'split') {
    return (
      <div className="flex h-36 overflow-hidden" style={{ backgroundColor: `#${tpl.bgColor}` }}>
        <div
          className="flex w-2/5 flex-col justify-between p-3 text-white"
          style={{ backgroundColor: `#${tpl.accentColor}` }}
        >
          <span className="w-fit rounded bg-white/20 px-1.5 py-0.5 text-[10px] font-medium">
            {tpl.scene}
          </span>
          <div className="h-1 w-8 rounded bg-white/60" />
        </div>
        <div className="flex flex-1 flex-col justify-center p-3.5">
          <div
            className="text-sm font-bold leading-snug"
            style={{ color: `#${tpl.textColor}` }}
          >
            {tpl.name}
          </div>
          <div className="mt-1.5 text-[11px] text-slate-500">
            含封面 + 目录 + {tpl.slides.length} 页核心内容
          </div>
        </div>
      </div>
    );
  }

  if (tpl.coverStyle === 'minimal') {
    return (
      <div className="flex h-36 flex-col justify-between border-b border-slate-100 bg-white p-4">
        <div className="flex items-center justify-between">
          <div
            className="h-1.5 w-10 rounded-full"
            style={{ backgroundColor: `#${tpl.accentColor}` }}
          />
          <span
            className="rounded px-2 py-0.5 text-[10px] font-semibold"
            style={{
              backgroundColor: `#${tpl.bgColor}`,
              color: `#${tpl.accentColor}`,
            }}
          >
            {tpl.scene}
          </span>
        </div>
        <div>
          <div className="text-sm font-bold leading-snug text-slate-900">{tpl.name}</div>
          <div className="mt-1 text-[11px] text-slate-400">
            极简画廊风 · 共 {tpl.slides.length + 2} 页
          </div>
        </div>
      </div>
    );
  }

  if (tpl.coverStyle === 'dark-tech') {
    return (
      <div className="relative flex h-36 flex-col justify-between bg-slate-900 p-4 text-white">
        <div
          className="absolute left-0 top-0 bottom-0 w-1.5"
          style={{ backgroundColor: `#${tpl.secondaryColor}` }}
        />
        <span
          className="w-fit rounded px-2 py-0.5 text-[10px] font-semibold text-white"
          style={{ backgroundColor: `#${tpl.accentColor}` }}
        >
          {tpl.scene}
        </span>
        <div>
          <div className="text-sm font-bold leading-snug text-white">{tpl.name}</div>
          <div className="mt-1 text-[11px] text-slate-400">
            深色路演风 · 共 {tpl.slides.length + 2} 页
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="flex h-36 flex-col justify-between p-4 text-white"
      style={{ backgroundColor: `#${tpl.accentColor}` }}
    >
      <span className="w-fit rounded bg-white/20 px-2 py-0.5 text-[10px] font-medium">
        {tpl.scene}
      </span>
      <div>
        <div className="text-sm font-bold leading-snug">{tpl.name}</div>
        <div className="mt-1 text-[11px] text-white/80">
          含封面 + 目录 + {tpl.slides.length} 页结构化内容
        </div>
      </div>
    </div>
  );
};

export const PptTemplates: React.FC = () => {
  const [category, setCategory] = useState<PptCategory>('全部');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<PptTemplateMeta>(PPT_TEMPLATES[0]);
  const [title, setTitle] = useState('毕业论文（设计）答辩汇报');
  const [subtitle, setSubtitle] = useState('某某大学 · 计算机与信息工程学院');
  const [presenter, setPresenter] = useState('张明');
  const [busy, setBusy] = useState(false);

  const filtered = useMemo(() => {
    return PPT_TEMPLATES.filter((t) => {
      const matchCat = category === '全部' || t.scene === category;
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.tags.some((tag) => tag.toLowerCase().includes(q));
      return matchCat && matchQuery;
    });
  }, [category, query]);

  const handleSelect = (tpl: PptTemplateMeta) => {
    setSelected(tpl);
    setTitle(`${tpl.scene}汇报演示`);
  };

  const handleDownload = async () => {
    setBusy(true);
    try {
      await generatePptxFile(selected, { title, subtitle, presenter });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-2xl font-bold text-slate-900">大学生场景化 PPT 模板中心</h2>
            <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
              {PPT_TEMPLATES.length} 套原创 & 开源精选
            </span>
          </div>
          <p className="mt-1 text-sm text-slate-500">
            升级多版式引擎（双栏图文 + KPI 数据卡片 + 时间轴 + 致谢封底），融合 GitHub presentation-template 开源社区 MIT 视觉规范并清晰标注致谢
          </p>
        </div>
        <div className="relative w-full md:w-64">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索答辩、数模、组会、招新..."
            className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm focus:border-blue-500 focus:outline-none"
          />
        </div>
      </div>

      {/* Category tabs */}
      <div className="flex flex-wrap gap-2">
        {PPT_CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
              category === cat
                ? 'bg-blue-600 text-white shadow-xs'
                : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Template Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {filtered.map((tpl) => {
          const active = selected.id === tpl.id;
          return (
            <button
              key={tpl.id}
              onClick={() => handleSelect(tpl)}
              className={`group flex flex-col overflow-hidden rounded-xl border text-left transition ${
                active
                  ? 'border-blue-500 bg-white ring-2 ring-blue-500/20'
                  : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-xs'
              }`}
            >
              <CoverPreview tpl={tpl} />
              <div className="flex flex-1 flex-col justify-between p-3.5">
                <p className="text-xs leading-relaxed text-slate-600">{tpl.description}</p>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-1.5">
                  <div className="flex flex-wrap gap-1">
                    {tpl.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] text-slate-600"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  {active && <CheckCircle2 className="h-4 w-4 text-blue-600" />}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Customizer + Slide outline preview */}
      <div className="grid grid-cols-1 gap-6 rounded-xl border border-slate-200 bg-white p-6 shadow-xs lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <div className="flex items-center gap-2 text-base font-bold text-slate-900">
            <Presentation className="h-5 w-5 text-blue-600" />
            已选：{selected.name}
          </div>
          <label className="block text-xs text-slate-600">
            主标题
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
            />
          </label>
          <label className="block text-xs text-slate-600">
            副标题 / 学院名称
            <input
              type="text"
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
            />
          </label>
          <label className="block text-xs text-slate-600">
            汇报人
            <input
              type="text"
              value={presenter}
              onChange={(e) => setPresenter(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
            />
          </label>

          <button
            onClick={handleDownload}
            disabled={busy}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-xs hover:bg-blue-700 disabled:opacity-60"
          >
            <Download className="h-4 w-4" />
            {busy ? '正在生成 PPTX...' : `一键下载「${selected.scene}」(.pptx)`}
          </button>

          <div className="rounded-lg bg-amber-50 p-3 text-xs leading-relaxed text-amber-800">
            <strong className="inline-flex items-center gap-1">
              <Sparkles className="h-3.5 w-3.5" />
              答辩防翻车贴士：
            </strong>
            导出后在 PowerPoint 中勾选「将字体嵌入文件」或额外另存一份 PDF 备用，防止教室电脑缺字体导致串行。
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-slate-800">
              模板内页结构预览（共 {selected.slides.length + 3} 页，含封面、双列目录、多版式正文与致谢封底）
            </span>
          </div>
          {selected.credit && (
            <div className="mt-2 flex flex-wrap items-center gap-2 rounded-lg border border-indigo-100 bg-indigo-50/70 px-3 py-2 text-xs text-indigo-800">
              <span className="font-semibold">开源视觉致谢：</span>
              <a
                href={selected.credit.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-mono font-semibold underline hover:text-indigo-600"
              >
                {selected.credit.repo}
                <ExternalLink className="h-3 w-3" />
              </a>
              <span className="rounded bg-indigo-100 px-1.5 py-0.5 text-[10px] font-bold">
                {selected.credit.license} License
              </span>
            </div>
          )}
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {selected.slides.map((s, idx) => (
              <div
                key={idx}
                className="rounded-lg border border-slate-200 p-3.5"
                style={{ backgroundColor: `#${selected.bgColor}` }}
              >
                <div className="flex items-center justify-between gap-1">
                  <div
                    className="text-xs font-bold"
                    style={{ color: `#${selected.accentColor}` }}
                  >
                    P{idx + 3} · {s.title}
                  </div>
                  {s.layout && s.layout !== 'standard' && (
                    <span className="rounded bg-white/80 px-1.5 py-0.5 text-[10px] font-medium text-slate-500">
                      {s.layout === 'metrics'
                        ? '数据卡片'
                        : s.layout === 'two-col'
                        ? '双栏图文'
                        : '时间轴'}
                    </span>
                  )}
                </div>
                <ul className="mt-2 space-y-1 text-xs text-slate-600">
                  {s.bullets.map((b, bIdx) => (
                    <li key={bIdx} className="truncate">
                      • {b}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* GitHub Open-Source Credits & Attribution */}
          <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-600">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-bold text-slate-800">
                GitHub 开源模板库致谢与来源标注（MIT 开源协议）
              </span>
              <a
                href="https://github.com/topics/presentation-template"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-medium text-blue-600 hover:underline"
              >
                浏览 GitHub presentation-template 主题库
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
            <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {GITHUB_OSS_CREDITS.map((c) => (
                <a
                  key={c.repo}
                  href={c.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex flex-col rounded-lg border border-slate-200 bg-white p-2.5 transition hover:border-blue-300"
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-mono text-[11px] font-bold text-slate-800 truncate">
                      {c.repo}
                    </span>
                    <span className="shrink-0 rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700">
                      {c.license}
                    </span>
                  </div>
                  <span className="mt-1 text-[11px] text-slate-500">{c.desc}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
