import React, { useMemo, useState } from 'react';
import {
  Camera,
  CheckCircle2,
  Eye,
  EyeOff,
  ImagePlus,
  LayoutTemplate,
  Plus,
  Printer,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { PhotoShape, ResumeData, ResumeLayoutStyle } from '../types';
import {
  makeDefaultAvatarSvg,
  RESUME_CATEGORIES,
  RESUME_TEMPLATES,
  ResumeCategory,
  ResumeTemplateMeta,
} from '../data/resumeTemplates';

const PHOTO_BG_OPTIONS = [
  { label: '纯白', value: '#ffffff' },
  { label: '证件蓝', value: '#2563eb' },
  { label: '浅蓝', value: '#60a5fa' },
  { label: '证件红', value: '#dc2626' },
  { label: '极简灰', value: '#f1f5f9' },
];

const LAYOUT_OPTIONS: { id: ResumeLayoutStyle; label: string }[] = [
  { id: 'luxury', label: '华丽渐变尊享' },
  { id: 'classic', label: '经典右上证件照' },
  { id: 'sidebar', label: '左侧深色侧栏' },
  { id: 'banner', label: '顶部彩色横幅' },
  { id: 'academic', label: '极简学术一页纸' },
];

export const ResumeBuilder: React.FC = () => {
  const [category, setCategory] = useState<ResumeCategory>('全部');
  const [selectedTpl, setSelectedTpl] = useState<ResumeTemplateMeta>(RESUME_TEMPLATES[0]);
  const [layout, setLayout] = useState<ResumeLayoutStyle>(RESUME_TEMPLATES[0].layout);
  const [accent, setAccent] = useState<string>(RESUME_TEMPLATES[0].accent);
  const [photoBg, setPhotoBg] = useState<string>('#ffffff');
  const [data, setData] = useState<ResumeData>(RESUME_TEMPLATES[0].data);

  const filteredTemplates = useMemo(() => {
    if (category === '全部') return RESUME_TEMPLATES;
    return RESUME_TEMPLATES.filter((t) => t.category === category);
  }, [category]);

  const selectTemplate = (tpl: ResumeTemplateMeta) => {
    // Preserve user's uploaded custom photo when switching templates!
    const isCustomUploadedPhoto = data.photo && !data.photo.startsWith('data:image/svg+xml');
    setSelectedTpl(tpl);
    setLayout(tpl.layout);
    setAccent(tpl.accent);
    setData({
      ...tpl.data,
      photo: isCustomUploadedPhoto ? data.photo : tpl.data.photo,
      showPhoto: data.showPhoto,
      photoShape: isCustomUploadedPhoto ? data.photoShape : tpl.data.photoShape,
    });
  };

  const updateField = <K extends keyof ResumeData>(key: K, value: ResumeData[K]) => {
    setData((prev) => ({ ...prev, [key]: value }));
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateField('photo', reader.result);
        updateField('showPhoto', true);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const addExperience = () => {
    updateField('experiences', [
      ...data.experiences,
      {
        id: `exp_${Date.now()}`,
        org: '新增实习/社团单位',
        role: '担任职务',
        period: '2026.01 - 2026.06',
        bullets: ['使用 STAR 法则量化描述你的核心贡献与产出。'],
      },
    ]);
  };

  const removeExperience = (id: string) => {
    updateField(
      'experiences',
      data.experiences.filter((e) => e.id !== id)
    );
  };

  const photoShapeClass = (shape: PhotoShape, size: 'md' | 'lg' = 'md') => {
    if (shape === 'circle') {
      return size === 'lg'
        ? 'h-28 w-28 rounded-full object-cover'
        : 'h-24 w-24 rounded-full object-cover';
    }
    if (shape === 'rounded') {
      return size === 'lg'
        ? 'h-32 w-24 rounded-xl object-cover'
        : 'h-[112px] w-[84px] rounded-xl object-cover';
    }
    return size === 'lg'
      ? 'h-32 w-24 rounded-xs object-cover'
      : 'h-[112px] w-[84px] rounded-xs object-cover';
  };

  const renderPhoto = (size: 'md' | 'lg' = 'md', borderClass = 'border border-slate-200') => {
    if (!data.showPhoto) return null;
    return (
      <div
        className={`shrink-0 overflow-hidden shadow-xs ${borderClass} ${
          data.photoShape === 'circle'
            ? 'rounded-full'
            : data.photoShape === 'rounded'
            ? 'rounded-xl'
            : 'rounded-xs'
        }`}
        style={{ backgroundColor: photoBg }}
      >
        <img
          src={data.photo || makeDefaultAvatarSvg(accent)}
          alt="个人证件照"
          className={photoShapeClass(data.photoShape, size)}
        />
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="no-print flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-2xl font-bold text-slate-900">大学生简历模板与在线生成器</h2>
            <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
              {RESUME_TEMPLATES.length} 套原创带照片模板
            </span>
          </div>
          <p className="mt-1 text-sm text-slate-500">
            所有模板均支持本地上传嵌入一寸证件照 / 头像，4 种专业排版随心切换，一键导出高清 A4 PDF
          </p>
        </div>
        <button
          onClick={() => window.print()}
          className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white shadow-xs hover:bg-slate-800"
        >
          <Printer className="h-4 w-4" />
          导出高清 A4 PDF
        </button>
      </div>

      {/* Template Gallery Selector */}
      <div className="no-print rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {RESUME_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`rounded-lg px-3 py-1 text-xs font-medium transition ${
                  category === cat
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
            <LayoutTemplate className="h-3.5 w-3.5" />
            <span>排版切换：</span>
            {LAYOUT_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                onClick={() => setLayout(opt.id)}
                className={`rounded-md px-2 py-1 text-[11px] font-medium ${
                  layout === opt.id
                    ? 'bg-slate-900 text-white'
                    : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
          {filteredTemplates.map((tpl) => {
            const active = selectedTpl.id === tpl.id;
            return (
              <button
                key={tpl.id}
                onClick={() => selectTemplate(tpl)}
                className={`relative flex flex-col justify-between rounded-xl border p-3 text-left transition ${
                  active
                    ? 'border-blue-500 bg-blue-50/40 ring-1 ring-blue-500'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span
                    className="h-2.5 w-7 rounded-full"
                    style={{ backgroundColor: tpl.accent }}
                  />
                  {active && <CheckCircle2 className="h-4 w-4 text-blue-600" />}
                </div>
                <div className="mt-2 text-xs font-bold text-slate-900">{tpl.name}</div>
                <div className="mt-1 flex items-center justify-between text-[10px] text-slate-500">
                  <span>{tpl.badge}</span>
                  <span className="rounded bg-slate-100 px-1 py-0.5 text-[9px]">含照片</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split: Editor + Live A4 Preview */}
      <div id="resume-print-wrapper" className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Editor */}
        <div className="no-print space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-5">
          {/* Embedded Photo Upload Panel */}
          <div className="rounded-xl border border-blue-200 bg-blue-50/40 p-3.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
                <Camera className="h-4 w-4 text-blue-600" />
                嵌入个人照片 / 一寸证件照
              </div>
              <button
                onClick={() => updateField('showPhoto', !data.showPhoto)}
                className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-1 text-[11px] text-slate-600 hover:bg-slate-50"
              >
                {data.showPhoto ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
                {data.showPhoto ? '显示中' : '已隐藏'}
              </button>
            </div>

            <div className="mt-3 flex items-center gap-3.5">
              <div
                className="h-16 w-12 shrink-0 overflow-hidden rounded-md border border-slate-200"
                style={{ backgroundColor: photoBg }}
              >
                <img
                  src={data.photo || makeDefaultAvatarSvg(accent)}
                  alt="预览"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex-1 space-y-2">
                <div className="flex flex-wrap gap-1.5">
                  <label className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-700">
                    <ImagePlus className="h-3.5 w-3.5" />
                    上传本地照片
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      onChange={handlePhotoUpload}
                      className="hidden"
                    />
                  </label>
                  <button
                    onClick={() => updateField('photo', selectedTpl.data.photo)}
                    className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-600 hover:bg-slate-50"
                  >
                    恢复示例照
                  </button>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-600">
                  <span>形状：</span>
                  {(
                    [
                      { id: 'rect', label: '标准一寸' },
                      { id: 'rounded', label: '圆角' },
                      { id: 'circle', label: '圆形' },
                    ] as { id: PhotoShape; label: string }[]
                  ).map((s) => (
                    <button
                      key={s.id}
                      onClick={() => updateField('photoShape', s.id)}
                      className={`rounded px-1.5 py-0.5 ${
                        data.photoShape === s.id
                          ? 'bg-blue-600 text-white'
                          : 'bg-white text-slate-600 border border-slate-200'
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-2.5 flex flex-wrap items-center gap-2 text-[11px] text-slate-500">
              <span>相框底色（透明抠图可换底）：</span>
              {PHOTO_BG_OPTIONS.map((bg) => (
                <button
                  key={bg.value}
                  onClick={() => setPhotoBg(bg.value)}
                  title={bg.label}
                  className={`h-4 w-4 rounded-full border ${
                    photoBg === bg.value ? 'ring-2 ring-blue-500 ring-offset-1' : 'border-slate-300'
                  }`}
                  style={{ backgroundColor: bg.value }}
                />
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between pt-1">
            <span className="text-sm font-bold text-slate-900">编辑简历文字</span>
            <button
              onClick={() => setData(selectedTpl.data)}
              className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-800"
            >
              <RotateCcw className="h-3 w-3" />
              重置示例文字
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <label className="text-xs text-slate-600">
              姓名
              <input
                type="text"
                value={data.name}
                onChange={(e) => updateField('name', e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-sm"
              />
            </label>
            <label className="text-xs text-slate-600">
              毕业年份
              <input
                type="text"
                value={data.graduation}
                onChange={(e) => updateField('graduation', e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-sm"
              />
            </label>
            <label className="col-span-2 text-xs text-slate-600">
              求职意向 / 申请方向
              <input
                type="text"
                value={data.title}
                onChange={(e) => updateField('title', e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-sm"
              />
            </label>
            <label className="text-xs text-slate-600">
              手机号
              <input
                type="text"
                value={data.phone}
                onChange={(e) => updateField('phone', e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-sm"
              />
            </label>
            <label className="text-xs text-slate-600">
              邮箱
              <input
                type="text"
                value={data.email}
                onChange={(e) => updateField('email', e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-sm"
              />
            </label>
            <label className="col-span-2 text-xs text-slate-600">
              城市 / 政治面貌 / 附加信息
              <input
                type="text"
                value={data.location}
                onChange={(e) => updateField('location', e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-sm"
              />
            </label>
            <label className="text-xs text-slate-600">
              学校
              <input
                type="text"
                value={data.school}
                onChange={(e) => updateField('school', e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-sm"
              />
            </label>
            <label className="text-xs text-slate-600">
              专业与学历
              <input
                type="text"
                value={data.major}
                onChange={(e) => updateField('major', e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-sm"
              />
            </label>
            <label className="col-span-2 text-xs text-slate-600">
              GPA / 成绩排名
              <input
                type="text"
                value={data.gpa}
                onChange={(e) => updateField('gpa', e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-sm"
              />
            </label>
          </div>

          <label className="block text-xs text-slate-600">
            个人优势一句话总结
            <textarea
              rows={2}
              value={data.summary}
              onChange={(e) => updateField('summary', e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-200 p-2 text-sm"
            />
          </label>

          {/* Experiences list */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700">实习 / 科研 / 校园经历</span>
              <button
                onClick={addExperience}
                className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-1 text-[11px] font-medium text-slate-700 hover:bg-slate-200"
              >
                <Plus className="h-3 w-3" />
                新增一段
              </button>
            </div>
            {data.experiences.map((exp, idx) => (
              <div key={exp.id} className="space-y-2 rounded-lg bg-slate-50 p-3">
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={exp.org}
                    onChange={(e) => {
                      const next = [...data.experiences];
                      next[idx] = { ...next[idx], org: e.target.value };
                      updateField('experiences', next);
                    }}
                    className="flex-1 rounded border border-slate-200 bg-white px-2 py-1 text-xs font-medium"
                  />
                  {data.experiences.length > 1 && (
                    <button
                      onClick={() => removeExperience(exp.id)}
                      className="text-slate-400 hover:text-rose-600"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={exp.role}
                    onChange={(e) => {
                      const next = [...data.experiences];
                      next[idx] = { ...next[idx], role: e.target.value };
                      updateField('experiences', next);
                    }}
                    className="rounded border border-slate-200 bg-white px-2 py-1 text-xs"
                  />
                  <input
                    type="text"
                    value={exp.period}
                    onChange={(e) => {
                      const next = [...data.experiences];
                      next[idx] = { ...next[idx], period: e.target.value };
                      updateField('experiences', next);
                    }}
                    className="rounded border border-slate-200 bg-white px-2 py-1 text-xs"
                  />
                </div>
                <textarea
                  rows={3}
                  value={exp.bullets.join('\n')}
                  onChange={(e) => {
                    const next = [...data.experiences];
                    next[idx] = { ...next[idx], bullets: e.target.value.split('\n') };
                    updateField('experiences', next);
                  }}
                  className="w-full rounded border border-slate-200 bg-white p-2 text-xs"
                />
              </div>
            ))}
          </div>

          {data.projects[0] && (
            <div className="space-y-2 rounded-lg bg-slate-50 p-3">
              <div className="text-xs font-bold text-slate-700">代表项目经历</div>
              <input
                type="text"
                value={data.projects[0].name}
                onChange={(e) => {
                  const next = [...data.projects];
                  next[0] = { ...next[0], name: e.target.value };
                  updateField('projects', next);
                }}
                className="w-full rounded border border-slate-200 bg-white px-2 py-1 text-xs"
              />
              <textarea
                rows={3}
                value={data.projects[0].bullets.join('\n')}
                onChange={(e) => {
                  const next = [...data.projects];
                  next[0] = { ...next[0], bullets: e.target.value.split('\n') };
                  updateField('projects', next);
                }}
                className="w-full rounded border border-slate-200 bg-white p-2 text-xs"
              />
            </div>
          )}

          <label className="block text-xs text-slate-600">
            技能证书
            <input
              type="text"
              value={data.skills}
              onChange={(e) => updateField('skills', e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-sm"
            />
          </label>
          <label className="block text-xs text-slate-600">
            荣誉奖项
            <input
              type="text"
              value={data.awards}
              onChange={(e) => updateField('awards', e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-sm"
            />
          </label>
        </div>

        {/* Right: Live A4 Preview with 4 distinct layouts + embedded photo */}
        <div className="lg:col-span-7">
          <div
            id="resume-print-area"
            className="mx-auto min-h-[820px] overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
          >
            {layout === 'luxury' ? (
              <div className="min-h-[820px] bg-white">
                {/* Luxury Gradient Header with Decorative Gold/Accent Bar */}
                <div
                  className="relative overflow-hidden px-8 py-7 text-white"
                  style={{
                    background: `linear-gradient(135deg, ${accent} 0%, ${
                      selectedTpl.gradientTo || accent
                    } 100%)`,
                  }}
                >
                  <div
                    className="absolute inset-x-0 bottom-0 h-1.5"
                    style={{ backgroundColor: selectedTpl.goldAccent || '#f59e0b' }}
                  />
                  <div className="relative z-10 flex items-center justify-between gap-6">
                    <div className="flex-1">
                      <span
                        className="inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-wider uppercase"
                        style={{
                          backgroundColor: 'rgba(255,255,255,0.16)',
                          color: selectedTpl.goldAccent || '#fde68a',
                        }}
                      >
                        CURRICULUM VITAE · 个人简历
                      </span>
                      <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white">
                        {data.name}
                      </h1>
                      <p
                        className="mt-1 text-sm font-semibold"
                        style={{ color: selectedTpl.goldAccent || '#fde68a' }}
                      >
                        {data.title}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2 text-[11px] text-white/90">
                        <span className="rounded-md bg-white/12 px-2 py-0.5">📞 {data.phone}</span>
                        <span className="rounded-md bg-white/12 px-2 py-0.5">✉️ {data.email}</span>
                        <span className="rounded-md bg-white/12 px-2 py-0.5">📍 {data.location}</span>
                      </div>
                    </div>
                    {renderPhoto('lg', 'ring-4 ring-white/30 border-2 border-white')}
                  </div>
                </div>

                {/* Luxury Body */}
                <div className="space-y-5 p-8">
                  <div
                    className="rounded-xl border p-4 text-xs leading-relaxed text-slate-700"
                    style={{
                      borderColor: `${accent}26`,
                      backgroundColor: `${accent}08`,
                    }}
                  >
                    <strong className="mr-1.5" style={{ color: accent }}>
                      核心竞争力：
                    </strong>
                    {data.summary}
                  </div>

                  <section>
                    <div className="flex items-center gap-2 border-b border-slate-200 pb-1.5">
                      <span
                        className="h-4 w-1.5 rounded-full"
                        style={{ backgroundColor: selectedTpl.goldAccent || accent }}
                      />
                      <h3 className="text-sm font-extrabold tracking-wide" style={{ color: accent }}>
                        教育背景 · EDUCATION
                      </h3>
                    </div>
                    <div className="mt-2.5 flex flex-wrap items-center justify-between text-sm">
                      <div>
                        <strong className="text-slate-900">{data.school}</strong>
                        <span className="mx-2 text-slate-300">|</span>
                        <span className="font-medium text-slate-700">{data.major}</span>
                      </div>
                      <span
                        className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                        style={{ backgroundColor: `${accent}12`, color: accent }}
                      >
                        {data.graduation}
                      </span>
                    </div>
                    <div className="mt-1 text-xs font-medium text-slate-600">{data.gpa}</div>
                  </section>

                  <section>
                    <div className="flex items-center gap-2 border-b border-slate-200 pb-1.5">
                      <span
                        className="h-4 w-1.5 rounded-full"
                        style={{ backgroundColor: selectedTpl.goldAccent || accent }}
                      />
                      <h3 className="text-sm font-extrabold tracking-wide" style={{ color: accent }}>
                        核心经历 · EXPERIENCE
                      </h3>
                    </div>
                    <div className="mt-3 space-y-3.5">
                      {data.experiences.map((exp) => (
                        <div key={exp.id} className="rounded-lg border border-slate-100 bg-slate-50/60 p-3.5">
                          <div className="flex flex-wrap items-center justify-between text-sm">
                            <div>
                              <strong className="text-slate-900">{exp.org}</strong>
                              <span
                                className="ml-2 rounded px-1.5 py-0.5 text-[11px] font-semibold"
                                style={{ backgroundColor: `${accent}14`, color: accent }}
                              >
                                {exp.role}
                              </span>
                            </div>
                            <span className="text-xs font-medium text-slate-500">{exp.period}</span>
                          </div>
                          <ul className="mt-2 list-disc space-y-1 pl-4 text-xs leading-relaxed text-slate-700">
                            {exp.bullets.filter(Boolean).map((b, i) => (
                              <li key={i}>{b}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section>
                    <div className="flex items-center gap-2 border-b border-slate-200 pb-1.5">
                      <span
                        className="h-4 w-1.5 rounded-full"
                        style={{ backgroundColor: selectedTpl.goldAccent || accent }}
                      />
                      <h3 className="text-sm font-extrabold tracking-wide" style={{ color: accent }}>
                        代表项目与竞赛 · PROJECTS
                      </h3>
                    </div>
                    <div className="mt-3 space-y-3">
                      {data.projects.map((proj) => (
                        <div key={proj.id}>
                          <div className="flex flex-wrap items-center justify-between text-sm">
                            <div>
                              <strong className="text-slate-900">{proj.name}</strong>
                              <span className="ml-2 text-xs text-slate-600">{proj.role}</span>
                            </div>
                            <span className="text-xs text-slate-500">{proj.period}</span>
                          </div>
                          <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs leading-relaxed text-slate-700">
                            {proj.bullets.filter(Boolean).map((b, i) => (
                              <li key={i}>{b}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="rounded-lg border border-slate-100 bg-slate-50/70 p-3">
                      <div className="text-xs font-extrabold" style={{ color: accent }}>
                        专业技能 · SKILLS
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-700">{data.skills}</p>
                    </div>
                    <div className="rounded-lg border border-slate-100 bg-slate-50/70 p-3">
                      <div className="text-xs font-extrabold" style={{ color: accent }}>
                        荣誉奖项 · HONORS
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-700">{data.awards}</p>
                    </div>
                  </section>
                </div>
              </div>
            ) : layout === 'sidebar' ? (
              <div className="grid min-h-[820px] grid-cols-12">
                {/* Left Colored Sidebar with Embedded Photo */}
                <div
                  className="col-span-4 flex flex-col gap-5 p-6 text-white"
                  style={{ backgroundColor: accent }}
                >
                  <div className="flex flex-col items-center text-center">
                    {renderPhoto('lg', 'border-2 border-white/80')}
                    <h1 className="mt-3 text-xl font-bold">{data.name}</h1>
                    <p className="mt-1 text-[11px] leading-snug text-white/85">{data.title}</p>
                  </div>

                  <div className="space-y-1.5 border-t border-white/20 pt-4 text-[11px] text-white/90">
                    <div className="font-bold text-white">联系方式</div>
                    <div>电话：{data.phone}</div>
                    <div className="break-all">邮箱：{data.email}</div>
                    <div>状态：{data.location}</div>
                  </div>

                  <div className="space-y-1.5 border-t border-white/20 pt-4 text-[11px] text-white/90">
                    <div className="font-bold text-white">专业技能</div>
                    <p className="leading-relaxed">{data.skills}</p>
                  </div>

                  <div className="space-y-1.5 border-t border-white/20 pt-4 text-[11px] text-white/90">
                    <div className="font-bold text-white">荣誉奖项</div>
                    <p className="leading-relaxed">{data.awards}</p>
                  </div>
                </div>

                {/* Right Main Content */}
                <div className="col-span-8 space-y-5 p-7">
                  <div>
                    <h3 className="border-b pb-1 text-sm font-bold" style={{ color: accent, borderColor: accent }}>
                      个人简介
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600">{data.summary}</p>
                  </div>

                  <div>
                    <h3 className="border-b pb-1 text-sm font-bold" style={{ color: accent, borderColor: accent }}>
                      教育背景
                    </h3>
                    <div className="mt-2 flex items-center justify-between text-xs">
                      <strong className="text-slate-900">
                        {data.school} · {data.major}
                      </strong>
                      <span className="text-slate-500">{data.graduation}</span>
                    </div>
                    <div className="mt-1 text-xs text-slate-600">绩点与成绩：{data.gpa}</div>
                  </div>

                  <div>
                    <h3 className="border-b pb-1 text-sm font-bold" style={{ color: accent, borderColor: accent }}>
                      实习与实践经历
                    </h3>
                    <div className="mt-2.5 space-y-3">
                      {data.experiences.map((exp) => (
                        <div key={exp.id}>
                          <div className="flex items-center justify-between text-xs">
                            <strong className="text-slate-900">
                              {exp.org} · {exp.role}
                            </strong>
                            <span className="text-slate-500">{exp.period}</span>
                          </div>
                          <ul className="mt-1 list-disc space-y-1 pl-4 text-xs leading-relaxed text-slate-700">
                            {exp.bullets.filter(Boolean).map((b, i) => (
                              <li key={i}>{b}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="border-b pb-1 text-sm font-bold" style={{ color: accent, borderColor: accent }}>
                      代表项目经历
                    </h3>
                    <div className="mt-2.5 space-y-3">
                      {data.projects.map((proj) => (
                        <div key={proj.id}>
                          <div className="flex items-center justify-between text-xs">
                            <strong className="text-slate-900">
                              {proj.name} · {proj.role}
                            </strong>
                            <span className="text-slate-500">{proj.period}</span>
                          </div>
                          <ul className="mt-1 list-disc space-y-1 pl-4 text-xs leading-relaxed text-slate-700">
                            {proj.bullets.filter(Boolean).map((b, i) => (
                              <li key={i}>{b}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div>
                {/* Top Header for banner / classic / academic */}
                {layout === 'banner' ? (
                  <div
                    className="flex items-center justify-between gap-4 px-8 py-6 text-white"
                    style={{ backgroundColor: accent }}
                  >
                    <div className="flex-1">
                      <h1 className="text-2xl font-bold">{data.name}</h1>
                      <p className="mt-1 text-sm text-white/90">{data.title}</p>
                      <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-white/80">
                        <span>{data.phone}</span>
                        <span>{data.email}</span>
                        <span>{data.location}</span>
                      </div>
                    </div>
                    {renderPhoto('md', 'border-2 border-white/90')}
                  </div>
                ) : (
                  <div
                    className={`flex items-start justify-between gap-5 px-8 pt-8 pb-5 ${
                      layout === 'academic' ? 'border-b border-slate-300' : 'border-b-2'
                    }`}
                    style={layout === 'classic' ? { borderColor: accent } : undefined}
                  >
                    <div className="flex-1">
                      <h1 className="text-2xl font-bold text-slate-900">{data.name}</h1>
                      <p className="mt-1 text-sm font-semibold" style={{ color: accent }}>
                        {data.title}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-500">
                        <span>电话：{data.phone}</span>
                        <span>·</span>
                        <span>邮箱：{data.email}</span>
                        <span>·</span>
                        <span>{data.location}</span>
                      </div>
                      <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                        {data.summary}
                      </p>
                    </div>
                    {renderPhoto('md', 'border border-slate-200')}
                  </div>
                )}

                {/* Body */}
                <div className="space-y-5 p-8">
                  {layout === 'banner' && (
                    <section>
                      <h3
                        className="border-l-4 pl-2.5 text-sm font-bold"
                        style={{ borderColor: accent, color: accent }}
                      >
                        个人优势
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-slate-600">{data.summary}</p>
                    </section>
                  )}

                  <section>
                    <h3
                      className={
                        layout === 'banner'
                          ? 'border-l-4 pl-2.5 text-sm font-bold'
                          : 'border-b border-slate-200 pb-1 text-sm font-bold'
                      }
                      style={{ borderColor: layout === 'banner' ? accent : undefined, color: accent }}
                    >
                      教育背景
                    </h3>
                    <div className="mt-2 flex flex-wrap items-center justify-between text-sm">
                      <div>
                        <strong className="text-slate-900">{data.school}</strong>
                        <span className="mx-2 text-slate-400">|</span>
                        <span className="text-slate-700">{data.major}</span>
                      </div>
                      <span className="text-xs text-slate-500">{data.graduation}</span>
                    </div>
                    <div className="mt-1 text-xs text-slate-600">绩点与成绩：{data.gpa}</div>
                  </section>

                  <section>
                    <h3
                      className={
                        layout === 'banner'
                          ? 'border-l-4 pl-2.5 text-sm font-bold'
                          : 'border-b border-slate-200 pb-1 text-sm font-bold'
                      }
                      style={{ borderColor: layout === 'banner' ? accent : undefined, color: accent }}
                    >
                      {layout === 'academic' ? '科研与学术经历' : '实习与校园经历'}
                    </h3>
                    <div className="mt-2.5 space-y-3">
                      {data.experiences.map((exp) => (
                        <div key={exp.id}>
                          <div className="flex flex-wrap items-center justify-between text-sm">
                            <div>
                              <strong className="text-slate-900">{exp.org}</strong>
                              <span className="ml-2 text-xs font-medium text-slate-600">
                                {exp.role}
                              </span>
                            </div>
                            <span className="text-xs text-slate-500">{exp.period}</span>
                          </div>
                          <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs leading-relaxed text-slate-700">
                            {exp.bullets.filter(Boolean).map((b, i) => (
                              <li key={i}>{b}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section>
                    <h3
                      className={
                        layout === 'banner'
                          ? 'border-l-4 pl-2.5 text-sm font-bold'
                          : 'border-b border-slate-200 pb-1 text-sm font-bold'
                      }
                      style={{ borderColor: layout === 'banner' ? accent : undefined, color: accent }}
                    >
                      项目与竞赛经历
                    </h3>
                    <div className="mt-2.5 space-y-3">
                      {data.projects.map((proj) => (
                        <div key={proj.id}>
                          <div className="flex flex-wrap items-center justify-between text-sm">
                            <div>
                              <strong className="text-slate-900">{proj.name}</strong>
                              <span className="ml-2 text-xs text-slate-600">{proj.role}</span>
                            </div>
                            <span className="text-xs text-slate-500">{proj.period}</span>
                          </div>
                          <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs leading-relaxed text-slate-700">
                            {proj.bullets.filter(Boolean).map((b, i) => (
                              <li key={i}>{b}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section>
                    <h3
                      className={
                        layout === 'banner'
                          ? 'border-l-4 pl-2.5 text-sm font-bold'
                          : 'border-b border-slate-200 pb-1 text-sm font-bold'
                      }
                      style={{ borderColor: layout === 'banner' ? accent : undefined, color: accent }}
                    >
                      技能证书与荣誉奖项
                    </h3>
                    <div className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-700">
                      <div>
                        <strong className="text-slate-900">专业技能：</strong>
                        {data.skills}
                      </div>
                      <div>
                        <strong className="text-slate-900">荣誉奖项：</strong>
                        {data.awards}
                      </div>
                    </div>
                  </section>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
