import React, { useState } from 'react';
import {
  BookOpen,
  Brain,
  Check,
  Copy,
  Download,
  FileUp,
  HelpCircle,
  Layers,
  Network,
  Settings,
  Sparkles,
} from 'lucide-react';
import { StudyResult } from '../types';
import {
  analyzeCoursewareLocally,
  analyzeCoursewareWithAI,
  extractTextFromFile,
  SAMPLE_COURSEWARE,
} from '../utils/studyExtractor';

type ResultTab = 'keypoints' | 'flashcards' | 'questions' | 'mindmap';

export const StudyExtractor: React.FC = () => {
  const [title, setTitle] = useState('操作系统期末核心复习笔记');
  const [rawText, setRawText] = useState(SAMPLE_COURSEWARE);
  const [result, setResult] = useState<StudyResult>(() =>
    analyzeCoursewareLocally(SAMPLE_COURSEWARE, '操作系统期末核心复习笔记')
  );
  const [activeTab, setActiveTab] = useState<ResultTab>('keypoints');
  const [flippedCards, setFlippedCards] = useState<Record<number, boolean>>({});
  const [revealedAnswers, setRevealedAnswers] = useState<Record<number, boolean>>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  // Optional AI API config (BYOK, stored locally)
  const [showAiConfig, setShowAiConfig] = useState(false);
  const [useAi, setUseAi] = useState(false);
  const [apiBaseUrl, setApiBaseUrl] = useState(
    () => localStorage.getItem('unisurvival_ai_url') || 'https://api.deepseek.com/v1'
  );
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('unisurvival_ai_key') || '');
  const [apiModel, setApiModel] = useState(
    () => localStorage.getItem('unisurvival_ai_model') || 'deepseek-chat'
  );

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError('');
    setLoading(true);
    try {
      const extracted = await extractTextFromFile(file);
      setTitle(extracted.title);
      setRawText(extracted.text);
      const localRes = analyzeCoursewareLocally(extracted.text, extracted.title);
      setResult(localRes);
      setFlippedCards({});
      setRevealedAnswers({});
    } catch (err) {
      setError(err instanceof Error ? err.message : '文件解析失败');
    } finally {
      setLoading(false);
      e.target.value = '';
    }
  };

  const handleAnalyze = async () => {
    if (!rawText.trim()) {
      setError('请先上传课件或粘贴文本内容。');
      return;
    }
    setError('');
    setLoading(true);
    setFlippedCards({});
    setRevealedAnswers({});
    try {
      if (useAi) {
        if (!apiKey.trim()) {
          throw new Error('已开启 AI 增强模式，请先在右上角“AI 模型配置”中填写 API Key。');
        }
        localStorage.setItem('unisurvival_ai_url', apiBaseUrl);
        localStorage.setItem('unisurvival_ai_key', apiKey);
        localStorage.setItem('unisurvival_ai_model', apiModel);
        const aiRes = await analyzeCoursewareWithAI(rawText, title || '未命名课件', {
          baseUrl: apiBaseUrl,
          apiKey,
          model: apiModel,
        });
        setResult(aiRes);
      } else {
        const localRes = analyzeCoursewareLocally(rawText, title || '未命名课件');
        setResult(localRes);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : '提炼失败');
    } finally {
      setLoading(false);
    }
  };

  const exportMarkdown = () => {
    const md = [
      `# ${result.title} — 期末重点提炼`,
      '',
      `> ${result.summary}`,
      '',
      '## 一、核心考点清单',
      ...result.keyPoints.flatMap((kp) => [
        `### ${kp.chapter}`,
        ...kp.points.map((p) => `- ${p}`),
        '',
      ]),
      '## 二、高频名词速记卡',
      ...result.flashcards.map((f) => `- **${f.term}**：${f.definition}`),
      '',
      '## 三、期末预测简答题',
      ...result.examQuestions.flatMap((q, i) => [
        `### ${i + 1}. ${q.question}`,
        q.answer,
        '',
      ]),
    ].join('\n');

    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${result.title}-期末突击笔记.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const copySummary = async () => {
    const text = result.keyPoints
      .map((kp) => `【${kp.chapter}】\n${kp.points.map((p) => `• ${p}`).join('\n')}`)
      .join('\n\n');
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">课件 / 长文重点提炼</h2>
          <p className="mt-1 text-sm text-slate-500">
            上传 PPTX / DOCX / TXT / MD 课件或粘贴笔记，一键生成考点清单、名词速记卡、预测简答题与知识框架
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowAiConfig((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
              useAi
                ? 'border-blue-200 bg-blue-50 text-blue-700'
                : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Settings className="h-3.5 w-3.5" />
            {useAi ? 'AI 增强模式已开启' : '本地免 Key 模式（可配 AI）'}
          </button>
        </div>
      </div>

      {/* Optional AI Config panel */}
      {showAiConfig && (
        <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4 text-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="font-semibold text-slate-800">可选：接入兼容 OpenAI 格式的大模型 API</div>
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-blue-700">
              <input
                type="checkbox"
                checked={useAi}
                onChange={(e) => setUseAi(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-blue-600"
              />
              启用 AI 深度提炼（关闭则纯本地免费提取）
            </label>
          </div>
          <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-3">
            <label className="block text-xs text-slate-600">
              API Base URL（支持 DeepSeek / 通义千问等）
              <input
                type="text"
                value={apiBaseUrl}
                onChange={(e) => setApiBaseUrl(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs"
              />
            </label>
            <label className="block text-xs text-slate-600">
              API Key（仅存本机浏览器）
              <input
                type="password"
                value={apiKey}
                placeholder="sk-..."
                onChange={(e) => setApiKey(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs"
              />
            </label>
            <label className="block text-xs text-slate-600">
              模型名称
              <input
                type="text"
                value={apiModel}
                onChange={(e) => setApiModel(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs"
              />
            </label>
          </div>
        </div>
      )}

      {/* Main split area */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Input panel */}
        <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-5">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-slate-900">1. 上传课件或粘贴长文</span>
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-800">
              <FileUp className="h-3.5 w-3.5" />
              上传 PPTX / DOCX / TXT
              <input
                type="file"
                accept=".pptx,.docx,.txt,.md"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>
          </div>

          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="课件或文献标题"
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium focus:border-blue-500 focus:outline-none"
          />

          <textarea
            rows={13}
            value={rawText}
            onChange={(e) => setRawText(e.target.value)}
            placeholder="在此粘贴课程笔记、教材章节或论文正文，或点击右上角直接上传 .pptx / .docx 文件..."
            className="w-full rounded-lg border border-slate-200 p-3 text-sm leading-relaxed text-slate-700 focus:border-blue-500 focus:outline-none"
          />

          {error && (
            <div className="rounded-lg bg-rose-50 px-3 py-2 text-xs text-rose-700">{error}</div>
          )}

          <div className="flex items-center justify-between gap-2">
            <span className="text-xs text-slate-400">当前字数：{rawText.length} 字</span>
            <button
              onClick={handleAnalyze}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-xs hover:bg-blue-700 disabled:opacity-60"
            >
              <Sparkles className="h-4 w-4" />
              {loading ? '正在解析提炼...' : useAi ? 'AI 深度提炼重点' : '一键提炼期末重点'}
            </button>
          </div>
        </div>

        {/* Right: Structured Output */}
        <div className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-base font-bold text-slate-900">{result.title}</h3>
              <p className="mt-0.5 text-xs text-slate-500">{result.summary}</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={copySummary}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs text-slate-600 hover:bg-slate-50"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? '已复制' : '复制考点'}
              </button>
              <button
                onClick={exportMarkdown}
                className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-emerald-700"
              >
                <Download className="h-3.5 w-3.5" />
                导出笔记 (.md)
              </button>
            </div>
          </div>

          {/* Result Tabs */}
          <div className="mt-3 flex flex-wrap gap-2">
            {[
              { id: 'keypoints', label: '核心考点清单', icon: BookOpen, count: result.keyPoints.length },
              { id: 'flashcards', label: '名词速记卡', icon: Layers, count: result.flashcards.length },
              { id: 'questions', label: '预测简答题', icon: HelpCircle, count: result.examQuestions.length },
              { id: 'mindmap', label: '知识脑图大纲', icon: Network, count: result.mindmap.length },
            ].map((t) => {
              const Icon = t.icon;
              return (
                <button
                  key={t.id}
                  onClick={() => setActiveTab(t.id as ResultTab)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                    activeTab === t.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {t.label}
                  <span className="opacity-75">({t.count})</span>
                </button>
              );
            })}
          </div>

          {/* Tab Content */}
          <div className="mt-4 flex-1 space-y-4 overflow-y-auto max-h-[480px] pr-1">
            {activeTab === 'keypoints' &&
              result.keyPoints.map((sec, idx) => (
                <div key={idx} className="rounded-lg border border-slate-100 bg-slate-50/70 p-4">
                  <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-100 text-xs text-blue-700">
                      {idx + 1}
                    </span>
                    {sec.chapter}
                  </div>
                  <ul className="mt-2.5 space-y-1.5 text-sm text-slate-700">
                    {sec.points.map((pt, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

            {activeTab === 'flashcards' && (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {result.flashcards.map((card, idx) => {
                  const flipped = !!flippedCards[idx];
                  return (
                    <button
                      key={idx}
                      onClick={() =>
                        setFlippedCards((prev) => ({ ...prev, [idx]: !prev[idx] }))
                      }
                      className={`min-h-[110px] rounded-xl border p-4 text-left transition ${
                        flipped
                          ? 'border-blue-300 bg-blue-50/70'
                          : 'border-slate-200 bg-white hover:border-blue-300'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[11px] font-medium text-slate-400">
                        <span>速记卡 #{idx + 1}</span>
                        <span>{flipped ? '点击隐藏答案' : '点击翻面背诵'}</span>
                      </div>
                      <div className="mt-2 font-bold text-slate-900">{card.term}</div>
                      {flipped ? (
                        <p className="mt-2 text-xs leading-relaxed text-slate-700">
                          {card.definition}
                        </p>
                      ) : (
                        <p className="mt-2 text-xs text-blue-600">先在脑中默背定义，再点击核对 →</p>
                      )}
                    </button>
                  );
                })}
              </div>
            )}

            {activeTab === 'questions' &&
              result.examQuestions.map((q, idx) => {
                const shown = !!revealedAnswers[idx];
                return (
                  <div key={idx} className="rounded-lg border border-slate-200 p-4">
                    <div className="font-semibold text-slate-900">
                      {idx + 1}. {q.question}
                    </div>
                    <button
                      onClick={() =>
                        setRevealedAnswers((prev) => ({ ...prev, [idx]: !prev[idx] }))
                      }
                      className="mt-2 text-xs font-medium text-blue-600 hover:underline"
                    >
                      {shown ? '收起参考采分点' : '展开参考采分点'}
                    </button>
                    {shown && (
                      <div className="mt-2 whitespace-pre-line rounded-lg bg-emerald-50/70 p-3 text-xs leading-relaxed text-slate-700">
                        {q.answer}
                      </div>
                    )}
                  </div>
                );
              })}

            {activeTab === 'mindmap' && (
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-3 py-1.5 text-sm font-bold text-white">
                  <Brain className="h-4 w-4 text-blue-400" />
                  {result.title}
                </div>
                <div className="ml-4 space-y-3 border-l-2 border-blue-200 pl-4">
                  {result.mindmap.map((node, idx) => (
                    <div key={idx} className="relative">
                      <span className="absolute -left-[21px] top-2.5 h-2.5 w-2.5 rounded-full bg-blue-500 ring-4 ring-white" />
                      <div className="rounded-lg border border-blue-100 bg-blue-50/50 px-3 py-2 text-sm font-semibold text-blue-900">
                        {node.topic}
                      </div>
                      <div className="mt-1.5 ml-3 space-y-1 border-l border-slate-200 pl-3">
                        {node.children.map((ch, cIdx) => (
                          <div key={cIdx} className="text-xs text-slate-600">
                            • {ch}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
