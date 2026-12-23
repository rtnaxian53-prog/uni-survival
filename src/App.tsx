import React, { useState } from 'react';
import {
  ArrowRight,
  BookMarked,
  Brain,
  Calculator,
  FileSpreadsheet,
  FileText,
  GraduationCap,
  LayoutDashboard,
  Menu,
  Presentation,
  ShieldCheck,
  UserSquare2,
  X,
} from 'lucide-react';
import { ModuleId } from './types';
import { GpaCalculator } from './components/GpaCalculator';
import { StudyExtractor } from './components/StudyExtractor';
import { CajPdfTool } from './components/CajPdfTool';
import { ThesisTemplates } from './components/ThesisTemplates';
import { PptTemplates } from './components/PptTemplates';
import { ResumeBuilder } from './components/ResumeBuilder';

interface NavItem {
  id: ModuleId;
  label: string;
  shortDesc: string;
  badge?: string;
  category: '概览' | '期末保命' | '论文与汇报' | '求职与升学';
  icon: React.FC<{ className?: string }>;
  accentClass: string;
}

const NAV_ITEMS: NavItem[] = [
  {
    id: 'dashboard',
    label: '求生舱总览',
    shortDesc: '六大核心功能一站直达',
    category: '概览',
    icon: LayoutDashboard,
    accentClass: 'bg-slate-900 text-white',
  },
  {
    id: 'gpa',
    label: 'GPA 与挂科测算',
    shortDesc: '多高校绩点算法、期末卷面保命分反推、保研目标 GPA 测算与挂科模拟',
    badge: '新增',
    category: '期末保命',
    icon: Calculator,
    accentClass: 'bg-blue-50 text-blue-600',
  },
  {
    id: 'study',
    label: '课件 / 长文重点提炼',
    shortDesc: '上传 PPTX / DOCX / 笔记，一键提取核心考点、名词速记卡、预测简答题与脑图',
    badge: '新增',
    category: '期末保命',
    icon: Brain,
    accentClass: 'bg-indigo-50 text-indigo-600',
  },
  {
    id: 'caj',
    label: 'CAJ 转 PDF 工具箱',
    shortDesc: '知网 CAJ/NH 文献本地无损提取 PDF，附带 PDF 合并与作业照片转 A4 PDF',
    category: '论文与汇报',
    icon: FileSpreadsheet,
    accentClass: 'bg-emerald-50 text-emerald-600',
  },
  {
    id: 'thesis',
    label: '论文模板与国标引用',
    shortDesc: '本科毕设、开题报告、课程论文、实验报告一键导出规范 .docx + GB/T 7714 生成器',
    category: '论文与汇报',
    icon: BookMarked,
    accentClass: 'bg-teal-50 text-teal-600',
  },
  {
    id: 'ppt',
    label: '场景化 PPT 模板',
    shortDesc: '16 套原创无版权模板，覆盖毕业答辩、开题/中期、数模/互联网+、组会、招新等，一键导出 .pptx',
    badge: '16套',
    category: '论文与汇报',
    icon: Presentation,
    accentClass: 'bg-amber-50 text-amber-600',
  },
  {
    id: 'resume',
    label: '简历模板与生成器',
    shortDesc: '10 套带嵌入照片的校园专属简历模板（4 种专业排版），支持上传本地证件照一键导出 PDF',
    badge: '10套·含照',
    category: '求职与升学',
    icon: UserSquare2,
    accentClass: 'bg-rose-50 text-rose-600',
  },
];

export default function App() {
  const [active, setActive] = useState<ModuleId>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigate = (id: ModuleId) => {
    setActive(id);
    setMobileMenuOpen(false);
  };

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-slate-200 bg-white lg:flex">
        <div className="flex items-center gap-2.5 border-b border-slate-100 px-5 py-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white shadow-xs">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div>
            <div className="text-base font-bold tracking-tight text-slate-900">大学求生舱</div>
            <div className="text-[11px] font-medium text-slate-400">UniSurvival v1.0</div>
          </div>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto p-3">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = active === item.id;
            return (
              <button
                key={item.id}
                onClick={() => navigate(item.id)}
                className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm font-medium transition ${
                  isActive
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className={`h-4 w-4 ${isActive ? 'text-blue-600' : 'text-slate-400'}`} />
                  {item.label}
                </span>
                {item.badge && (
                  <span className="rounded-full bg-blue-600 px-1.5 py-0.5 text-[10px] font-semibold text-white">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="border-t border-slate-100 p-4">
          <div className="rounded-xl bg-slate-50 p-3 text-xs text-slate-600">
            <div className="flex items-center gap-1.5 font-semibold text-slate-800">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              纯净本地 · 无广告无套路
            </div>
            <p className="mt-1 leading-relaxed text-slate-500">
              成绩单、课件、简历与文档转换均在浏览器本地完成，不上传服务器、不强制注册。
            </p>
          </div>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/40"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative z-10 flex w-64 flex-col bg-white p-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2 font-bold text-slate-900">
                <GraduationCap className="h-5 w-5 text-blue-600" />
                大学求生舱
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-3 space-y-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => navigate(item.id)}
                    className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium ${
                      active === item.id
                        ? 'bg-blue-50 text-blue-700'
                        : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex flex-1 flex-col">
        {/* Mobile Topbar */}
        <header className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 lg:hidden">
          <div className="flex items-center gap-2 font-bold text-slate-900">
            <GraduationCap className="h-5 w-5 text-blue-600" />
            大学求生舱
          </div>
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="rounded-lg border border-slate-200 p-1.5 text-slate-600"
          >
            <Menu className="h-5 w-5" />
          </button>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 p-5 sm:p-8">
          {active === 'dashboard' && (
            <div className="space-y-8">
              {/* Hero Banner */}
              <div className="rounded-2xl bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 p-7 text-white shadow-sm">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-blue-50">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  专为大学生打造 · 纯净免费 · 开箱即用
                </div>
                <h1 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
                  欢迎来到「大学求生舱」
                </h1>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-blue-100">
                  一站解决期末不挂科、课件突击复习、知网 CAJ 转换、国标论文与答辩 PPT 排版、以及实习/保研简历制作。所有文档均可在浏览器本地直接生成与导出。
                </p>
                <div className="mt-5 flex flex-wrap gap-2.5">
                  <button
                    onClick={() => navigate('gpa')}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-50"
                  >
                    <Calculator className="h-4 w-4" />
                    测算期末保命分
                  </button>
                  <button
                    onClick={() => navigate('study')}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-white/15 px-4 py-2 text-sm font-semibold text-white hover:bg-white/25"
                  >
                    <Brain className="h-4 w-4" />
                    提炼课件核心考点
                  </button>
                </div>
              </div>

              {/* 6 Feature Cards */}
              <div>
                <h2 className="text-lg font-bold text-slate-900">六大核心求生模块</h2>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {NAV_ITEMS.filter((i) => i.id !== 'dashboard').map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.id}
                        onClick={() => navigate(item.id)}
                        className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-xs transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
                      >
                        <div>
                          <div className="flex items-center justify-between">
                            <div
                              className={`flex h-10 w-10 items-center justify-center rounded-xl ${item.accentClass}`}
                            >
                              <Icon className="h-5 w-5" />
                            </div>
                            <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-500">
                              {item.category}
                            </span>
                          </div>
                          <div className="mt-4 flex items-center gap-2">
                            <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-600">
                              {item.label}
                            </h3>
                            {item.badge && (
                              <span className="rounded-full bg-blue-100 px-2 py-0.5 text-[10px] font-semibold text-blue-700">
                                {item.badge}
                              </span>
                            )}
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                            {item.shortDesc}
                          </p>
                        </div>

                        <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-blue-600">
                          立即使用
                          <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {active === 'gpa' && <GpaCalculator />}
          {active === 'study' && <StudyExtractor />}
          {active === 'caj' && <CajPdfTool />}
          {active === 'thesis' && <ThesisTemplates />}
          {active === 'ppt' && <PptTemplates />}
          {active === 'resume' && <ResumeBuilder />}
        </main>
      </div>
    </div>
  );
}
