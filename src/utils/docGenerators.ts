import {
  AlignmentType,
  Document,
  HeadingLevel,
  Packer,
  Paragraph,
  TextRun,
} from 'docx';
import PptxGenJS from 'pptxgenjs';
import { PDFDocument } from 'pdf-lib';
import { PptTemplateMeta } from '../data/pptTemplates';

export interface ThesisConfig {
  templateId: 'bachelor' | 'proposal' | 'course' | 'lab';
  title: string;
  school: string;
  major: string;
  author: string;
  studentId: string;
  advisor: string;
}

export async function generateThesisDocx(cfg: ThesisConfig): Promise<Blob> {
  const typeLabelMap: Record<ThesisConfig['templateId'], string> = {
    bachelor: '本科毕业论文（设计）',
    proposal: '毕业论文开题报告',
    course: '课程学术论文',
    lab: '综合实验报告',
  };

  const sectionsByType: Record<ThesisConfig['templateId'], { h: string; body: string }[]> = {
    bachelor: [
      {
        h: '摘  要',
        body: '【写作提示：300~500字，简明扼要说明研究背景、研究方法、核心实验结果与结论。切忌写成引言。】\n关键词：关键词一；关键词二；关键词三；关键词四',
      },
      {
        h: 'Abstract',
        body: '[English abstract corresponding to the Chinese abstract. Use passive voice or concise academic expressions.]\nKeywords: Keyword 1; Keyword 2; Keyword 3',
      },
      {
        h: '第一章 绪论',
        body: '1.1 研究背景与意义\n在此阐述本课题的现实背景、理论价值与实际应用意义。\n\n1.2 国内外研究现状\n梳理国内外代表性文献，指出当前研究的不足，从而引出本文切入点。\n\n1.3 本文主要研究内容与结构安排\n分点概括本文各章节的核心工作。',
      },
      {
        h: '第二章 相关理论与关键技术',
        body: '2.1 核心理论基础\n介绍本文所依赖的数学模型、算法原理或学科理论。\n\n2.2 关键技术与工具\n说明系统开发或实验分析所使用的关键技术栈。',
      },
      {
        h: '第三章 系统设计 / 研究方法',
        body: '3.1 总体架构设计\n在此插入架构图（图 3-1 总体架构图，图题居中置于图下方，宋体五号）。\n\n3.2 核心模块详细设计\n详细说明关键流程、数据结构或实验变量控制。',
      },
      {
        h: '第四章 实验结果与分析',
        body: '4.1 实验环境与数据集\n列出硬件配置、软件版本与数据来源。\n\n4.2 结果对比与讨论\n使用三线表（表 4-1，表题置于表上方）展示实验数据，并进行归因分析。',
      },
      {
        h: '第五章 总结与展望',
        body: '5.1 全文总结\n总结本文取得的成果与创新点。\n\n5.2 研究不足与未来展望\n客观分析局限性并提出后续改进方向。',
      },
      {
        h: '参考文献',
        body: '[1] 作者. 题名[J]. 刊名, 2025, 12(3): 45-52.\n[2] Author A, Author B. Paper Title[C]//Proceedings of Conference. 2024: 100-108.\n[3] 著作者. 书名[M]. 北京: 高等教育出版社, 2023: 15-30.',
      },
      {
        h: '致  谢',
        body: '时光荏苒，大学四年的学习生活即将画上句号。谨向指导老师、同窗好友与家人致以最诚挚的谢意。',
      },
    ],
    proposal: [
      { h: '一、选题背景与研究意义', body: '说明选题来源、理论意义与实践价值（约 500 字）。' },
      { h: '二、国内外研究现状述评', body: '按主题分类综述近 5 年代表性文献，并指出尚未解决的问题。' },
      { h: '三、研究目标、内容与拟解决的关键问题', body: '1. 研究目标\n2. 主要研究内容\n3. 拟解决的关键问题' },
      { h: '四、研究方法与技术路线', body: '说明文献研究法、实证分析法或工程实验法，并附技术路线图。' },
      { h: '五、进度安排与预期成果', body: '第1-3周：文献调研与开题；第4-8周：核心实验与撰写初稿；第9-12周：修改定稿与答辩。' },
      { h: '六、主要参考文献', body: '[1] 参考文献示例[J]. 期刊名, 2025, 1(1): 1-10.' },
    ],
    course: [
      { h: '摘要与关键词', body: '简述核心观点与研究结论（200字左右）。\n关键词：关键词一；关键词二；关键词三' },
      { h: '一、引言', body: '提出问题，说明讨论该主题的必要性。' },
      { h: '二、核心分析与论证', body: '分 2~3 个小节展开论述，结合案例或数据进行支撑。' },
      { h: '三、结论与启示', body: '总结观点，提出可行建议。' },
      { h: '参考文献', body: '[1] 作者. 文献题名[J]. 期刊名称, 2025(2): 12-18.' },
    ],
    lab: [
      { h: '一、实验目的', body: '1. 掌握本实验涉及的核心原理与操作流程；\n2. 学会分析实验误差并得出合理结论。' },
      { h: '二、实验环境与器材', body: '硬件/仪器：___\n软件/平台：___' },
      { h: '三、实验原理与步骤', body: '简述核心公式或算法流程，并分步记录操作过程。' },
      { h: '四、实验数据记录与结果分析', body: '在此插入实验数据表与截图，对比理论值与实测值。' },
      { h: '五、实验心得与思考题解答', body: '记录实验中遇到的问题、排查方法及思考题回答。' },
    ],
  };

  const doc = new Document({
    sections: [
      {
        properties: {},
        children: [
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 800, after: 200 },
            children: [
              new TextRun({
                text: cfg.school || '某某大学',
                bold: true,
                size: 44,
                font: 'SimSun',
              }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 600 },
            children: [
              new TextRun({
                text: typeLabelMap[cfg.templateId],
                bold: true,
                size: 36,
                font: 'SimHei',
              }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 200, after: 800 },
            children: [
              new TextRun({
                text: cfg.title || '基于深度学习的高校学习效率提升研究',
                bold: true,
                size: 32,
                font: 'SimHei',
              }),
            ],
          }),
          ...[
            `专    业：${cfg.major || '计算机科学与技术'}`,
            `姓    名：${cfg.author || '张同学'}`,
            `学    号：${cfg.studentId || '2023010101'}`,
            `指导教师：${cfg.advisor || '李教授'}`,
            `日    期：${new Date().getFullYear()} 年 ${new Date().getMonth() + 1} 月`,
          ].map(
            (line) =>
              new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: { after: 180 },
                children: [new TextRun({ text: line, size: 28, font: 'SimSun' })],
              })
          ),
          new Paragraph({ text: '', pageBreakBefore: true }),
          ...sectionsByType[cfg.templateId].flatMap((sec) => [
            new Paragraph({
              heading: HeadingLevel.HEADING_1,
              spacing: { before: 320, after: 160 },
              children: [
                new TextRun({
                  text: sec.h,
                  bold: true,
                  size: 30,
                  font: 'SimHei',
                }),
              ],
            }),
            ...sec.body.split('\n').map(
              (line) =>
                new Paragraph({
                  spacing: { line: 360, after: 120 },
                  indent: { firstLine: 480 },
                  children: [
                    new TextRun({
                      text: line,
                      size: 24,
                      font: 'SimSun',
                    }),
                  ],
                })
            ),
          ]),
        ],
      },
    ],
  });

  return Packer.toBlob(doc);
}

export async function generatePptxFile(
  tpl: PptTemplateMeta,
  custom: { title: string; subtitle: string; presenter: string }
): Promise<void> {
  const pptx = new PptxGenJS();
  pptx.layout = 'LAYOUT_16x9';
  pptx.title = custom.title || tpl.name;
  pptx.author = custom.presenter || 'UniSurvival';

  const displayTitle = custom.title || `${tpl.scene}汇报演示`;
  const displaySubtitle = custom.subtitle || '某某大学 · 某某学院';
  const displayPresenter = `汇报人：${custom.presenter || '张同学'}   |   ${new Date().toLocaleDateString('zh-CN')}`;

  // 1. Cover slide with distinct layout based on coverStyle
  const cover = pptx.addSlide();
  if (tpl.coverStyle === 'split') {
    cover.background = { color: tpl.bgColor };
    cover.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 3.6, h: 5.625, fill: { color: tpl.accentColor } });
    cover.addShape(pptx.ShapeType.rect, { x: 3.6, y: 0, w: 0.12, h: 5.625, fill: { color: tpl.secondaryColor } });
    cover.addText(tpl.scene, {
      x: 0.5, y: 1.9, w: 2.6, h: 0.5, fontSize: 16, bold: true, color: 'FFFFFF',
      align: 'center', fill: { color: 'FFFFFF', transparency: 82 }, fontFace: 'Microsoft YaHei',
    });
    cover.addText(displayTitle, {
      x: 4.1, y: 1.6, w: 5.4, h: 1.5, fontSize: 30, bold: true, color: tpl.textColor, fontFace: 'Microsoft YaHei',
    });
    cover.addText(displaySubtitle, {
      x: 4.1, y: 3.2, w: 5.4, h: 0.5, fontSize: 16, color: '475569', fontFace: 'Microsoft YaHei',
    });
    cover.addText(displayPresenter, {
      x: 4.1, y: 4.3, w: 5.4, h: 0.4, fontSize: 13, color: '64748B', fontFace: 'Microsoft YaHei',
    });
  } else if (tpl.coverStyle === 'minimal') {
    cover.background = { color: 'FFFFFF' };
    cover.addShape(pptx.ShapeType.rect, { x: 0.8, y: 1.1, w: 1.2, h: 0.08, fill: { color: tpl.accentColor } });
    cover.addText(tpl.scene, {
      x: 0.8, y: 1.35, w: 4.0, h: 0.4, fontSize: 13, bold: true, color: tpl.accentColor, fontFace: 'Microsoft YaHei',
    });
    cover.addText(displayTitle, {
      x: 0.8, y: 1.95, w: 8.4, h: 1.4, fontSize: 34, bold: true, color: tpl.textColor, fontFace: 'Microsoft YaHei',
    });
    cover.addText(displaySubtitle, {
      x: 0.8, y: 3.45, w: 8.4, h: 0.5, fontSize: 16, color: '64748B', fontFace: 'Microsoft YaHei',
    });
    cover.addText(displayPresenter, {
      x: 0.8, y: 4.6, w: 8.4, h: 0.4, fontSize: 12, color: '94A3B8', fontFace: 'Microsoft YaHei',
    });
  } else if (tpl.coverStyle === 'dark-tech') {
    cover.background = { color: '0F172A' };
    cover.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 0.25, h: 5.625, fill: { color: tpl.secondaryColor } });
    cover.addShape(pptx.ShapeType.rect, { x: 0.8, y: 0.9, w: 2.2, h: 0.4, fill: { color: tpl.accentColor } });
    cover.addText(tpl.scene, {
      x: 0.8, y: 0.9, w: 2.2, h: 0.4, fontSize: 13, bold: true, color: 'FFFFFF', align: 'center', fontFace: 'Microsoft YaHei',
    });
    cover.addText(displayTitle, {
      x: 0.8, y: 1.7, w: 8.4, h: 1.5, fontSize: 34, bold: true, color: 'F8FAFC', fontFace: 'Microsoft YaHei',
    });
    cover.addText(displaySubtitle, {
      x: 0.8, y: 3.35, w: 8.4, h: 0.5, fontSize: 17, color: 'CBD5E1', fontFace: 'Microsoft YaHei',
    });
    cover.addText(displayPresenter, {
      x: 0.8, y: 4.55, w: 8.4, h: 0.4, fontSize: 13, color: '94A3B8', fontFace: 'Microsoft YaHei',
    });
  } else {
    cover.background = { color: tpl.accentColor };
    cover.addShape(pptx.ShapeType.rect, { x: 0, y: 4.9, w: 10, h: 0.725, fill: { color: '000000', transparency: 82 } });
    cover.addText(tpl.scene, {
      x: 0.8, y: 0.95, w: 2.8, h: 0.42, fontSize: 13, bold: true, color: 'FFFFFF',
      fill: { color: 'FFFFFF', transparency: 80 }, align: 'center', fontFace: 'Microsoft YaHei',
    });
    cover.addText(displayTitle, {
      x: 0.8, y: 1.75, w: 8.4, h: 1.5, fontSize: 34, bold: true, color: 'FFFFFF', fontFace: 'Microsoft YaHei',
    });
    cover.addText(displaySubtitle, {
      x: 0.8, y: 3.4, w: 8.4, h: 0.5, fontSize: 17, color: 'E2E8F0', fontFace: 'Microsoft YaHei',
    });
    cover.addText(displayPresenter, {
      x: 0.8, y: 5.05, w: 8.4, h: 0.4, fontSize: 13, color: 'E2E8F0', fontFace: 'Microsoft YaHei',
    });
  }

  // 2. Agenda / Directory slide (clean 2-column numbered cards)
  const agenda = pptx.addSlide();
  agenda.background = { color: tpl.bgColor };
  agenda.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 10, h: 0.14, fill: { color: tpl.accentColor } });
  agenda.addText('目录 / CONTENTS', {
    x: 0.7, y: 0.45, w: 8.6, h: 0.6, fontSize: 24, bold: true, color: tpl.accentColor, fontFace: 'Microsoft YaHei',
  });
  tpl.slides.forEach((s, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = 0.7 + col * 4.45;
    const y = 1.4 + row * 1.15;
    agenda.addShape(pptx.ShapeType.roundRect, {
      x, y, w: 4.15, h: 0.92, fill: { color: 'FFFFFF' }, line: { color: 'E2E8F0', pt: 1 },
    });
    agenda.addShape(pptx.ShapeType.rect, {
      x, y, w: 0.12, h: 0.92, fill: { color: tpl.secondaryColor },
    });
    agenda.addText(`0${idx + 1}`, {
      x: x + 0.25, y: y + 0.12, w: 0.7, h: 0.68, fontSize: 22, bold: true, color: tpl.accentColor, valign: 'middle',
    });
    agenda.addText(s.title, {
      x: x + 0.95, y: y + 0.12, w: 3.05, h: 0.68, fontSize: 14, bold: true, color: tpl.textColor, valign: 'middle', fontFace: 'Microsoft YaHei',
    });
  });

  // 3. Content slides with rich multi-layout support (two-col / metrics / timeline / standard)
  const totalPages = tpl.slides.length + 3;
  for (let i = 0; i < tpl.slides.length; i++) {
    const s = tpl.slides[i];
    const slide = pptx.addSlide();
    slide.background = { color: tpl.bgColor };
    slide.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 10, h: 0.14, fill: { color: tpl.accentColor } });
    slide.addShape(pptx.ShapeType.rect, { x: 0.6, y: 0.48, w: 0.12, h: 0.48, fill: { color: tpl.secondaryColor } });
    slide.addText(s.title, {
      x: 0.85, y: 0.42, w: 8.5, h: 0.62, fontSize: 23, bold: true, color: tpl.accentColor, fontFace: 'Microsoft YaHei',
    });

    if (s.layout === 'metrics' && s.metrics && s.metrics.length > 0) {
      const cardW = 2.75;
      s.metrics.slice(0, 3).forEach((m, mIdx) => {
        const mx = 0.6 + mIdx * 3.02;
        slide.addShape(pptx.ShapeType.roundRect, {
          x: mx, y: 1.35, w: cardW, h: 2.1, fill: { color: 'FFFFFF' }, line: { color: 'E2E8F0', pt: 1 },
        });
        slide.addShape(pptx.ShapeType.rect, {
          x: mx, y: 1.35, w: cardW, h: 0.1, fill: { color: mIdx === 1 ? tpl.secondaryColor : tpl.accentColor },
        });
        slide.addText(m.value, {
          x: mx + 0.15, y: 1.7, w: cardW - 0.3, h: 0.85, fontSize: 32, bold: true, color: tpl.accentColor, align: 'center', fontFace: 'Microsoft YaHei',
        });
        slide.addText(m.label, {
          x: mx + 0.15, y: 2.65, w: cardW - 0.3, h: 0.55, fontSize: 13, color: '475569', align: 'center', fontFace: 'Microsoft YaHei',
        });
      });
      slide.addShape(pptx.ShapeType.roundRect, {
        x: 0.6, y: 3.72, w: 8.8, h: 1.15, fill: { color: 'FFFFFF' }, line: { color: 'E2E8F0', pt: 1 },
      });
      slide.addText(s.bullets.join('\n'), {
        x: 0.85, y: 3.88, w: 8.3, h: 0.85, fontSize: 15, color: '1E293B', valign: 'middle', fontFace: 'Microsoft YaHei',
      });
    } else if (s.layout === 'two-col') {
      slide.addShape(pptx.ShapeType.roundRect, {
        x: 0.6, y: 1.3, w: 4.95, h: 3.6, fill: { color: 'FFFFFF' }, line: { color: 'E2E8F0', pt: 1 },
      });
      slide.addText(
        s.bullets.map((b) => ({ text: b, options: { bullet: true, breakLine: true } })),
        {
          x: 0.85, y: 1.55, w: 4.45, h: 3.1, fontSize: 15, color: '1E293B',
          lineSpacingMultiple: 1.5, fontFace: 'Microsoft YaHei',
        }
      );
      slide.addShape(pptx.ShapeType.roundRect, {
        x: 5.8, y: 1.3, w: 3.6, h: 3.6, fill: { color: 'F1F5F9' }, line: { color: tpl.secondaryColor, pt: 1.5, dashType: 'dash' },
      });
      slide.addText(s.visualHint || '图表 / 架构图 / 实验截图占位区\n（在 PowerPoint 中直接拖入图片）', {
        x: 6.0, y: 2.45, w: 3.2, h: 1.3, fontSize: 13, color: '64748B', align: 'center', valign: 'middle', fontFace: 'Microsoft YaHei',
      });
    } else if (s.layout === 'timeline') {
      slide.addShape(pptx.ShapeType.rect, {
        x: 0.9, y: 2.35, w: 8.2, h: 0.06, fill: { color: tpl.secondaryColor },
      });
      const count = Math.min(s.bullets.length, 4);
      const stepW = 8.8 / Math.max(count, 1);
      s.bullets.slice(0, 4).forEach((b, bIdx) => {
        const bx = 0.6 + bIdx * stepW;
        slide.addShape(pptx.ShapeType.ellipse, {
          x: bx + stepW / 2 - 0.22, y: 2.16, w: 0.44, h: 0.44, fill: { color: tpl.accentColor },
        });
        slide.addText(`${bIdx + 1}`, {
          x: bx + stepW / 2 - 0.22, y: 2.16, w: 0.44, h: 0.44, fontSize: 14, bold: true, color: 'FFFFFF', align: 'center', valign: 'middle',
        });
        slide.addShape(pptx.ShapeType.roundRect, {
          x: bx + 0.1, y: 2.85, w: stepW - 0.2, h: 1.9, fill: { color: 'FFFFFF' }, line: { color: 'E2E8F0', pt: 1 },
        });
        slide.addText(b, {
          x: bx + 0.22, y: 3.0, w: stepW - 0.44, h: 1.6, fontSize: 13, color: '1E293B', valign: 'middle', align: 'center', fontFace: 'Microsoft YaHei',
        });
      });
    } else {
      slide.addShape(pptx.ShapeType.roundRect, {
        x: 0.6, y: 1.3, w: 8.8, h: 3.65, fill: { color: 'FFFFFF' }, line: { color: 'E2E8F0', pt: 1 },
      });
      slide.addText(
        s.bullets.map((b) => ({ text: b, options: { bullet: true, breakLine: true } })),
        {
          x: 0.95, y: 1.55, w: 8.1, h: 3.15, fontSize: 17, color: '1E293B',
          lineSpacingMultiple: 1.5, fontFace: 'Microsoft YaHei',
        }
      );
    }

    const creditFooter = tpl.credit ? `Inspired by ${tpl.credit.repo} (${tpl.credit.license})  ·  ` : '';
    slide.addText(`${creditFooter}${displayTitle}  ·  ${i + 3} / ${totalPages}`, {
      x: 0.6, y: 5.15, w: 8.8, h: 0.3, fontSize: 10, color: '94A3B8', align: 'right',
    });
  }

  // 4. Polished Closing / Q&A slide
  const closing = pptx.addSlide();
  closing.background = { color: tpl.accentColor };
  closing.addShape(pptx.ShapeType.rect, { x: 4.2, y: 1.75, w: 1.6, h: 0.08, fill: { color: tpl.secondaryColor } });
  closing.addText('感谢聆听 · THANK YOU', {
    x: 0.8, y: 2.05, w: 8.4, h: 0.9, fontSize: 34, bold: true, color: 'FFFFFF', align: 'center', fontFace: 'Microsoft YaHei',
  });
  closing.addText('敬请各位老师 / 评委批评指正   |   Q & A', {
    x: 0.8, y: 3.05, w: 8.4, h: 0.55, fontSize: 16, color: 'E2E8F0', align: 'center', fontFace: 'Microsoft YaHei',
  });
  closing.addText(displayPresenter, {
    x: 0.8, y: 4.35, w: 8.4, h: 0.4, fontSize: 13, color: 'CBD5E1', align: 'center', fontFace: 'Microsoft YaHei',
  });

  await pptx.writeFile({ fileName: `${displayTitle}.pptx` });
}

/**
 * Inspect CAJ/NH/KDH/PDF file bytes and extract embedded standard PDF stream if present.
 * Many newer CNKI .caj/.nh files wrap a standard %PDF-...%%EOF stream directly inside!
 */
export async function convertCajToPdfInBrowser(file: File): Promise<{
  ok: boolean;
  blob?: Blob;
  message: string;
  detectedFormat: string;
}> {
  const buf = await file.arrayBuffer();
  const bytes = new Uint8Array(buf);
  const headerStr = new TextDecoder('latin1').decode(bytes.slice(0, 16));

  // Case 1: Already a standard PDF renamed to .caj or uploaded as .pdf
  if (headerStr.startsWith('%PDF-')) {
    return {
      ok: true,
      blob: new Blob([bytes], { type: 'application/pdf' }),
      message: '检测到文件底层为标准 PDF 流，已无损直接导出为可复制文字的 PDF！',
      detectedFormat: 'PDF-in-CAJ (标准封装)',
    };
  }

  // Case 2: Search for embedded %PDF- header inside container
  const pdfSig = [0x25, 0x50, 0x44, 0x46, 0x2d]; // %PDF-
  let pdfStart = -1;
  const searchLimit = Math.min(bytes.length - 5, 2 * 1024 * 1024);
  for (let i = 0; i < searchLimit; i++) {
    if (
      bytes[i] === pdfSig[0] &&
      bytes[i + 1] === pdfSig[1] &&
      bytes[i + 2] === pdfSig[2] &&
      bytes[i + 3] === pdfSig[3] &&
      bytes[i + 4] === pdfSig[4]
    ) {
      pdfStart = i;
      break;
    }
  }

  if (pdfStart !== -1) {
    const sliced = bytes.slice(pdfStart);
    return {
      ok: true,
      blob: new Blob([sliced], { type: 'application/pdf' }),
      message: `成功从偏移量 ${pdfStart} 字节处提取出内嵌 PDF 流，已无损转为标准 PDF！`,
      detectedFormat: headerStr.startsWith('CAJ') ? 'CAJ (内嵌 PDF 流)' : 'HN/KDH (内嵌 PDF 流)',
    };
  }

  // Case 3: Proprietary CAJ/HN/KDH compressed JBIG2/JBIG stream
  const magic = headerStr.slice(0, 4).replace(/[^\x20-\x7E]/g, '?');
  return {
    ok: false,
    detectedFormat: magic.startsWith('CAJ') ? '专有 CAJ 加密/私有流' : `私有格式 (${magic})`,
    message:
      '该文件属于知网早期私有编码格式（非内嵌 PDF 流），纯浏览器端无法直接解码私有 JBIG2 图像流。你可以使用下方提供的一键本地 Python (caj2pdf) 脚本无损转换，零广告不收费。',
  };
}

/**
 * Merge multiple PDF files into one in browser using pdf-lib.
 */
export async function mergePdfFiles(files: File[]): Promise<Blob> {
  const merged = await PDFDocument.create();
  for (const f of files) {
    const ab = await f.arrayBuffer();
    const doc = await PDFDocument.load(ab);
    const pages = await merged.copyPages(doc, doc.getPageIndices());
    pages.forEach((p) => merged.addPage(p));
  }
  const out = await merged.save();
  return new Blob([new Uint8Array(out)], { type: 'application/pdf' });
}

/**
 * Convert multiple PNG/JPG images into a single A4 PDF.
 */
export async function imagesToPdf(files: File[]): Promise<Blob> {
  const doc = await PDFDocument.create();
  for (const f of files) {
    const ab = await f.arrayBuffer();
    const isPng = f.type === 'image/png' || f.name.toLowerCase().endsWith('.png');
    const img = isPng ? await doc.embedPng(ab) : await doc.embedJpg(ab);
    const page = doc.addPage([595.28, 841.89]); // A4
    const margin = 28;
    const maxW = 595.28 - margin * 2;
    const maxH = 841.89 - margin * 2;
    const scale = Math.min(maxW / img.width, maxH / img.height, 1);
    const w = img.width * scale;
    const h = img.height * scale;
    page.drawImage(img, {
      x: (595.28 - w) / 2,
      y: (841.89 - h) / 2,
      width: w,
      height: h,
    });
  }
  const out = await doc.save();
  return new Blob([new Uint8Array(out)], { type: 'application/pdf' });
}
