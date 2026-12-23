import JSZip from 'jszip';
import { StudyResult } from '../types';

/**
 * Parse uploaded .pptx, .docx, .txt, or .md files directly in the browser.
 */
export async function extractTextFromFile(file: File): Promise<{ text: string; title: string }> {
  const ext = file.name.split('.').pop()?.toLowerCase() || '';
  const baseTitle = file.name.replace(/\.[^.]+$/, '');

  if (ext === 'txt' || ext === 'md' || ext === 'csv') {
    const text = await file.text();
    return { text, title: baseTitle };
  }

  if (ext === 'pptx') {
    const zip = await JSZip.loadAsync(file);
    const slideFiles = Object.keys(zip.files)
      .filter((name) => /^ppt\/slides\/slide\d+\.xml$/i.test(name))
      .sort((a, b) => {
        const na = parseInt(a.match(/slide(\d+)/i)?.[1] || '0', 10);
        const nb = parseInt(b.match(/slide(\d+)/i)?.[1] || '0', 10);
        return na - nb;
      });

    const parts: string[] = [];
    for (let i = 0; i < slideFiles.length; i++) {
      const xml = await zip.files[slideFiles[i]].async('string');
      const matches = Array.from(xml.matchAll(/<a:t[^>]*>([\s\S]*?)<\/a:t>/g))
        .map((m) => decodeXmlEntities(m[1]).trim())
        .filter(Boolean);
      if (matches.length > 0) {
        parts.push(`## 第 ${i + 1} 页\n${matches.join('\n')}`);
      }
    }
    return {
      text: parts.join('\n\n') || '未能从 PPTX 中提取到文字（可能是纯图片课件）。',
      title: baseTitle,
    };
  }

  if (ext === 'docx') {
    const zip = await JSZip.loadAsync(file);
    const docFile = zip.files['word/document.xml'];
    if (!docFile) {
      throw new Error('无效的 DOCX 文件结构');
    }
    const xml = await docFile.async('string');
    const paragraphs = xml.split(/<\/w:p>/).map((p) => {
      const texts = Array.from(p.matchAll(/<w:t[^>]*>([\s\S]*?)<\/w:t>/g))
        .map((m) => decodeXmlEntities(m[1]))
        .join('');
      return texts.trim();
    }).filter(Boolean);

    return { text: paragraphs.join('\n'), title: baseTitle };
  }

  throw new Error(`暂不支持 .${ext} 格式直接解析，请上传 .pptx / .docx / .txt / .md 或直接粘贴文本。`);
}

function decodeXmlEntities(str: string): string {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'");
}

/**
 * Local zero-API-key smart extractive analyzer for Chinese & English courseware.
 */
export function analyzeCoursewareLocally(rawText: string, title = '未命名课件'): StudyResult {
  const cleaned = rawText.replace(/\r\n/g, '\n').trim();
  const lines = cleaned.split('\n').map((l) => l.trim()).filter(Boolean);

  // 1. Group into sections / chapters
  const sections: { chapter: string; lines: string[] }[] = [];
  let current = { chapter: '核心概览', lines: [] as string[] };

  const headingRegex = /^(#{1,4}\s+|第[一二三四五六七八九十\d]+[章讲节页部分][:：\s]*|[一二三四五六七八九十]+[、.．]\s*|\d+(\.\d+)?[、.．\s]+[^\d])/;

  for (const line of lines) {
    if (headingRegex.test(line) && line.length <= 48) {
      if (current.lines.length > 0) sections.push(current);
      current = {
        chapter: line.replace(/^#{1,4}\s+/, '').trim(),
        lines: [],
      };
    } else {
      current.lines.push(line);
    }
  }
  if (current.lines.length > 0) sections.push(current);
  if (sections.length === 0) {
    sections.push({ chapter: '正文内容', lines });
  }

  // 2. Extract definitions / flashcards
  const flashcards: { term: string; definition: string }[] = [];
  const seenTerms = new Set<string>();
  const defPatterns = [
    /^([^：:。！？]{2,20})[：:]\s*(.{8,180})/,
    /^([^，,。！？]{2,18})(?:是指|指的是|定义为|简称|即)(.{8,180})/,
  ];

  for (const line of lines) {
    for (const pat of defPatterns) {
      const m = line.match(pat);
      if (m) {
        const term = m[1].replace(/^[\d•\-*、.．\s]+/, '').trim();
        const def = m[2].trim();
        if (term.length >= 2 && term.length <= 20 && !seenTerms.has(term) && !/^第\s*\d+\s*页$/.test(term)) {
          seenTerms.add(term);
          flashcards.push({ term, definition: def });
          break;
        }
      }
    }
    if (flashcards.length >= 12) break;
  }

  // Fallback flashcards if none matched colon/definition patterns
  if (flashcards.length === 0) {
    for (const sec of sections.slice(0, 6)) {
      if (sec.lines[0]) {
        flashcards.push({
          term: sec.chapter,
          definition: sec.lines.slice(0, 2).join(' ').slice(0, 140),
        });
      }
    }
  }

  // 3. Key points per chapter
  const keyPoints = sections.slice(0, 10).map((sec) => {
    const scored = sec.lines
      .filter((l) => l.length >= 6)
      .map((l) => {
        let score = 0;
        if (/[：:]|核心|重点|关键|原则|公式|特点|优点|缺点|区别|步骤|条件|定理|注意/.test(l)) score += 3;
        if (/^\d+[.)、]|^[•\-*]/.test(l)) score += 2;
        if (l.length >= 15 && l.length <= 120) score += 1;
        return { text: l, score };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 4)
      .map((x) => x.text);

    return {
      chapter: sec.chapter,
      points: scored.length > 0 ? scored : sec.lines.slice(0, 3),
    };
  });

  // 4. Generate predicted exam questions
  const examQuestions: { question: string; answer: string }[] = [];
  for (const fc of flashcards.slice(0, 4)) {
    examQuestions.push({
      question: `【名词解释】请简述「${fc.term}」的概念或核心含义。`,
      answer: fc.definition,
    });
  }
  for (const kp of keyPoints.slice(0, 4)) {
    if (kp.points.length >= 2 && examQuestions.length < 7) {
      examQuestions.push({
        question: `【简答题】请结合课程内容，简述「${kp.chapter}」的主要要点。`,
        answer: kp.points.map((p, idx) => `${idx + 1}. ${p}`).join('\n'),
      });
    }
  }

  // 5. Mindmap structure
  const mindmap = keyPoints.slice(0, 8).map((kp) => ({
    topic: kp.chapter,
    children: kp.points.slice(0, 4).map((p) => (p.length > 42 ? p.slice(0, 42) + '…' : p)),
  }));

  // 6. Summary
  const summary = `共解析 ${cleaned.length} 字，划分为 ${sections.length} 个知识模块，提炼出 ${flashcards.length} 张高频名词速记卡与 ${examQuestions.length} 道期末预测题。建议先按「核心考点清单」过一遍框架，再用「名词速记卡」考前突击背诵。`;

  return {
    title,
    summary,
    keyPoints,
    flashcards,
    examQuestions,
    mindmap,
    sourceStats: {
      chars: cleaned.length,
      sections: sections.length,
      mode: 'local',
    },
  };
}

/**
 * Optional AI-enhanced extractor using any OpenAI-compatible API endpoint
 * (DeepSeek, Qwen, OpenAI, Moonshot, etc.).
 */
export async function analyzeCoursewareWithAI(
  rawText: string,
  title: string,
  config: { baseUrl: string; apiKey: string; model: string }
): Promise<StudyResult> {
  const endpoint = `${config.baseUrl.replace(/\/$/, '')}/chat/completions`;
  const truncated = rawText.slice(0, 24000);

  const prompt = `你是一名精通中国大学期末突击复习的助教。请将以下课件/文献内容提炼为严格 JSON 格式（不要包含 markdown 代码块标记）：
{
  "summary": "100字以内的复习策略与内容总览",
  "keyPoints": [{"chapter": "章节名", "points": ["考点1", "考点2"]}],
  "flashcards": [{"term": "高频名词", "definition": "清晰易背的定义"}],
  "examQuestions": [{"question": "可能考的简答/论述题", "answer": "采分点清晰的参考答案"}],
  "mindmap": [{"topic": "一级节点", "children": ["二级要点1", "二级要点2"]}]
}

以下是课件内容（标题：${title}）：
${truncated}`;

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${config.apiKey}`,
    },
    body: JSON.stringify({
      model: config.model,
      messages: [
        { role: 'system', content: '你只返回合法的 JSON 对象，不输出额外解释文字。' },
        { role: 'user', content: prompt },
      ],
      temperature: 0.3,
    }),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(`AI 接口返回错误 (${res.status}): ${errText.slice(0, 160)}`);
  }

  const data = await res.json();
  const content: string = data?.choices?.[0]?.message?.content || '';
  const jsonMatch = content.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error('AI 返回格式未能解析为 JSON，已可切换回本地提炼模式。');
  }
  const parsed = JSON.parse(jsonMatch[0]);

  return {
    title,
    summary: parsed.summary || 'AI 已完成重点提炼。',
    keyPoints: Array.isArray(parsed.keyPoints) ? parsed.keyPoints : [],
    flashcards: Array.isArray(parsed.flashcards) ? parsed.flashcards : [],
    examQuestions: Array.isArray(parsed.examQuestions) ? parsed.examQuestions : [],
    mindmap: Array.isArray(parsed.mindmap) ? parsed.mindmap : [],
    sourceStats: {
      chars: rawText.length,
      sections: Array.isArray(parsed.keyPoints) ? parsed.keyPoints.length : 1,
      mode: 'ai',
    },
  };
}

export const SAMPLE_COURSEWARE = `# 操作系统期末核心复习笔记

## 第一章 进程与线程管理
进程：操作系统进行资源分配和调度的基本单位，拥有独立的地址空间。
线程：处理器调度的基本单位，共享所属进程的地址空间与资源，切换开销远小于进程。
进程五状态模型：创建态、就绪态、运行态、阻塞态、终止态。注意就绪态只能转为运行态，不能直接转为阻塞态。
死锁的四个必要条件：互斥条件、请求与保持条件、不可剥夺条件、循环等待条件。破坏任意一个条件即可预防死锁。
银行家算法：著名的死锁避免算法，通过安全性检查判断系统是否处于安全状态。

## 第二章 内存管理与虚拟内存
分页存储管理：将逻辑地址空间划分为固定大小的页，物理内存划分为同样大小的页框，有效消除外部碎片。
局部性原理：包括时间局部性和空间局部性，是虚拟内存和高速缓存（Cache）高效的理论基础。
缺页中断：访问的页面不在内存时触发的中断，属于故障类型，指令执行完成后需要重新执行该条指令。
常见页面置换算法：最佳置换算法（OPT）、先进先出（FIFO，可能产生 Belady 异常）、最近最久未使用（LRU）、时钟算法（CLOCK）。

## 第三章 文件系统与磁盘调度
索引节点（inode）：存放文件的元信息（权限、大小、数据块指针等），不包含文件名；文件名存放在目录项中。
磁盘调度算法：先来先服务（FCFS）、最短寻道时间优先（SSTF，可能导致饥饿）、扫描算法（SCAN/电梯算法）、循环扫描（C-SCAN）。`;
