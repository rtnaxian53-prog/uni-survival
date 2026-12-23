const SAMPLE_NOTE = `# 操作系统期末核心复习笔记

## 第一章 进程与线程管理
进程：操作系统进行资源分配和调度的基本单位，拥有独立的地址空间。
线程：处理器调度的基本单位，共享所属进程的地址空间与资源，切换开销远小于进程。
进程五状态模型：创建态、就绪态、运行态、阻塞态、终止态。注意就绪态只能转为运行态，不能直接转为阻塞态。
死锁的四个必要条件：互斥条件、请求与保持条件、不可剥夺条件、循环等待条件。破坏任意一个条件即可预防死锁。
银行家算法：著名的死锁避免算法，通过安全性检查判断系统是否处于安全状态。

## 第二章 内存管理与虚拟内存
分页存储管理：将逻辑地址空间划分为固定大小的页，物理内存划分为同样大小的页框，有效消除外部碎片。
局部性原理：包括时间局部性和空间局部性，是虚拟内存和高速缓存高效的理论基础。
缺页中断：访问的页面不在内存时触发的中断，指令执行完成后需要重新执行该条指令。
常见页面置换算法：最佳置换算法（OPT）、先进先出（FIFO，可能产生 Belady 异常）、最近最久未使用（LRU）、时钟算法（CLOCK）。`;

function analyzeNotes(rawText) {
  const cleaned = (rawText || '').replace(/\r\n/g, '\n').trim();
  const lines = cleaned.split('\n').map((l) => l.trim()).filter(Boolean);

  const sections = [];
  let current = { chapter: '核心概览', lines: [] };
  const headingRegex = /^(#{1,4}\s+|第[一二三四五六七八九十\d]+[章讲节页部分][:：\s]*|[一二三四五六七八九十]+[、.．]\s*|\d+(\.\d+)?[、.．\s]+[^\d])/;

  lines.forEach((line) => {
    if (headingRegex.test(line) && line.length <= 48) {
      if (current.lines.length > 0) sections.push(current);
      current = { chapter: line.replace(/^#{1,4}\s+/, '').trim(), lines: [] };
    } else {
      current.lines.push(line);
    }
  });
  if (current.lines.length > 0) sections.push(current);
  if (sections.length === 0) sections.push({ chapter: '正文内容', lines });

  const flashcards = [];
  const seen = {};
  const defPatterns = [
    /^([^：:。！？]{2,20})[：:]\s*(.{6,180})/,
    /^([^，,。！？]{2,18})(?:是指|指的是|定义为|简称|即)(.{6,180})/,
  ];

  for (let i = 0; i < lines.length && flashcards.length < 10; i++) {
    const line = lines[i];
    for (let p = 0; p < defPatterns.length; p++) {
      const m = line.match(defPatterns[p]);
      if (m) {
        const term = m[1].replace(/^[\d•\-*、.．\s]+/, '').trim();
        const def = m[2].trim();
        if (term.length >= 2 && !seen[term]) {
          seen[term] = true;
          flashcards.push({ term, definition: def, flipped: false });
          break;
        }
      }
    }
  }

  const keyPoints = sections.slice(0, 8).map((sec) => ({
    chapter: sec.chapter,
    points: sec.lines.slice(0, 5),
  }));

  const questions = flashcards.slice(0, 5).map((fc, idx) => ({
    id: idx,
    question: `【名词解释】请简述「${fc.term}」的核心含义。`,
    answer: fc.definition,
    open: false,
  }));

  return {
    summary: `共解析 ${cleaned.length} 字，划分为 ${sections.length} 个模块，提炼出 ${flashcards.length} 张速记卡与 ${questions.length} 道预测题。`,
    keyPoints,
    flashcards,
    questions,
  };
}

module.exports = {
  SAMPLE_NOTE,
  analyzeNotes,
};
