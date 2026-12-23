import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  Download,
  FilePlus2,
  FileText,
  Image as ImageIcon,
  Layers,
  Terminal,
  Upload,
} from 'lucide-react';
import {
  convertCajToPdfInBrowser,
  imagesToPdf,
  mergePdfFiles,
} from '../utils/docGenerators';

interface CajTask {
  name: string;
  size: string;
  status: 'ok' | 'needs_cli';
  format: string;
  message: string;
  downloadUrl?: string;
  outName?: string;
}

export const CajPdfTool: React.FC = () => {
  const [cajTasks, setCajTasks] = useState<CajTask[]>([]);
  const [mergeFiles, setMergeFiles] = useState<File[]>([]);
  const [imgFiles, setImgFiles] = useState<File[]>([]);
  const [busy, setBusy] = useState(false);
  const [toolMsg, setToolMsg] = useState('');
  const [copiedCmd, setCopiedCmd] = useState(false);

  const handleCajUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    setBusy(true);
    const results: CajTask[] = [];
    for (const f of files) {
      const res = await convertCajToPdfInBrowser(f);
      const outName = f.name.replace(/\.(caj|nh|kdh)$/i, '') + '.pdf';
      results.push({
        name: f.name,
        size: `${(f.size / 1024).toFixed(1)} KB`,
        status: res.ok ? 'ok' : 'needs_cli',
        format: res.detectedFormat,
        message: res.message,
        downloadUrl: res.blob ? URL.createObjectURL(res.blob) : undefined,
        outName,
      });
    }
    setCajTasks((prev) => [...results, ...prev]);
    setBusy(false);
    e.target.value = '';
  };

  const handleMergePdf = async () => {
    if (mergeFiles.length < 2) {
      setToolMsg('请至少选择 2 个 PDF 文件进行合并。');
      return;
    }
    setBusy(true);
    setToolMsg('');
    try {
      const blob = await mergePdfFiles(mergeFiles);
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `合并文档_${mergeFiles.length}份.pdf`;
      a.click();
      URL.revokeObjectURL(url);
      setToolMsg(`已成功将 ${mergeFiles.length} 个 PDF 合并并下载！`);
    } catch (err) {
      setToolMsg(err instanceof Error ? err.message : 'PDF 合并失败，请确认文件未加密。');
    } finally {
      setBusy(false);
    }
  };

  const handleImagesToPdf = async () => {
    if (imgFiles.length === 0) {
      setToolMsg('请先选择 JPG / PNG 图片（如手写作业拍照）。');
      return;
    }
    setBusy(true);
    setToolMsg('');
    try {
      const blob = await imagesToPdf(imgFiles);
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `图片合集_${imgFiles.length}页.pdf`;
      a.click();
      URL.revokeObjectURL(url);
      setToolMsg(`已将 ${imgFiles.length} 张图片排版为 A4 PDF 并下载！`);
    } catch (err) {
      setToolMsg(err instanceof Error ? err.message : '图片转 PDF 失败，请仅上传标准 JPG/PNG。');
    } finally {
      setBusy(false);
    }
  };

  const cliSnippet = `git clone https://github.com/caj2pdf/caj2pdf.git
cd caj2pdf
pip install -r requirements.txt
python caj2pdf convert 你的论文.caj -o 输出.pdf`;

  const copyCli = async () => {
    await navigator.clipboard.writeText(cliSnippet);
    setCopiedCmd(true);
    setTimeout(() => setCopiedCmd(false), 1800);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">CAJ 转 PDF 与学术文档工具箱</h2>
        <p className="mt-1 text-sm text-slate-500">
          100% 浏览器本地处理，文件不上传任何云端服务器，无广告、不限制页数、不强制充 VIP
        </p>
      </div>

      {/* CAJ -> PDF main card */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex items-center gap-2 text-base font-bold text-slate-900">
          <FileText className="h-5 w-5 text-blue-600" />
          CAJ / NH / KDH 转标准 PDF
        </div>
        <p className="mt-1 text-xs text-slate-500">
          自动识别新版知网文献内嵌的 PDF 流并无损提取，保留文字可复制与高清矢量清晰度。
        </p>

        <label className="mt-4 flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50/70 px-6 py-10 text-center transition hover:border-blue-400 hover:bg-blue-50/30">
          <Upload className="h-8 w-8 text-blue-600" />
          <span className="mt-2 text-sm font-semibold text-slate-800">
            {busy ? '正在解析文件流...' : '点击选择或拖入 .caj / .nh / .kdh 文件（支持批量）'}
          </span>
          <span className="mt-1 text-xs text-slate-400">纯本地转换，保护你的未发表论文与文献隐私</span>
          <input
            type="file"
            multiple
            accept=".caj,.nh,.kdh,.pdf"
            onChange={handleCajUpload}
            className="hidden"
          />
        </label>

        {cajTasks.length > 0 && (
          <div className="mt-4 space-y-2.5">
            {cajTasks.map((t, idx) => (
              <div
                key={idx}
                className="flex flex-col gap-3 rounded-lg border border-slate-200 p-3.5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-start gap-3">
                  {t.status === 'ok' ? (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" />
                  )}
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-sm font-semibold text-slate-900">
                      <span>{t.name}</span>
                      <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[11px] font-normal text-slate-600">
                        {t.size} · {t.format}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-slate-600">{t.message}</p>
                  </div>
                </div>
                {t.status === 'ok' && t.downloadUrl && (
                  <a
                    href={t.downloadUrl}
                    download={t.outName}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-medium text-white hover:bg-emerald-700"
                  >
                    <Download className="h-3.5 w-3.5" />
                    下载 PDF
                  </a>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Honest fallback guide for legacy encrypted CAJ */}
        <div className="mt-5 rounded-lg border border-slate-200 bg-slate-900 p-4 text-slate-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-200">
              <Terminal className="h-4 w-4 text-emerald-400" />
              遇到早期私有编码 CAJ？免费开源本地转换命令（caj2pdf）
            </div>
            <button
              onClick={copyCli}
              className="inline-flex items-center gap-1 rounded bg-slate-800 px-2 py-1 text-[11px] text-slate-300 hover:bg-slate-700"
            >
              <Copy className="h-3 w-3" />
              {copiedCmd ? '已复制' : '复制命令'}
            </button>
          </div>
          <pre className="mt-2 overflow-x-auto text-xs leading-relaxed text-emerald-300">
            {cliSnippet}
          </pre>
        </div>
      </div>

      {/* Extra practical PDF utilities */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {/* PDF Merger */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center gap-2 text-base font-semibold text-slate-900">
            <Layers className="h-5 w-5 text-indigo-600" />
            多份 PDF 一键合并
          </div>
          <p className="mt-1 text-xs text-slate-500">
            合并封面、论文正文、查重报告、实习证明材料，按选择顺序拼接。
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100">
              <FilePlus2 className="h-4 w-4" />
              选择多个 PDF ({mergeFiles.length} 个已选)
              <input
                type="file"
                multiple
                accept=".pdf"
                onChange={(e) => setMergeFiles(Array.from(e.target.files || []))}
                className="hidden"
              />
            </label>
            <button
              onClick={handleMergePdf}
              disabled={busy || mergeFiles.length < 2}
              className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
            >
              <Download className="h-3.5 w-3.5" />
              合并并下载
            </button>
          </div>
        </div>

        {/* Images to PDF */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center gap-2 text-base font-semibold text-slate-900">
            <ImageIcon className="h-5 w-5 text-emerald-600" />
            作业照片 / 图片转 A4 PDF
          </div>
          <p className="mt-1 text-xs text-slate-500">
            把手机拍的手写高数作业、实验记录照片自动居中排版为单份 A4 PDF 交作业。
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100">
              <ImageIcon className="h-4 w-4" />
              选择 JPG / PNG ({imgFiles.length} 张已选)
              <input
                type="file"
                multiple
                accept="image/png,image/jpeg"
                onChange={(e) => setImgFiles(Array.from(e.target.files || []))}
                className="hidden"
              />
            </label>
            <button
              onClick={handleImagesToPdf}
              disabled={busy || imgFiles.length === 0}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-medium text-white hover:bg-emerald-700 disabled:opacity-50"
            >
              <Download className="h-3.5 w-3.5" />
              生成 A4 PDF
            </button>
          </div>
        </div>
      </div>

      {toolMsg && (
        <div className="rounded-lg border border-blue-200 bg-blue-50 px-4 py-2.5 text-sm text-blue-800">
          {toolMsg}
        </div>
      )}
    </div>
  );
};
