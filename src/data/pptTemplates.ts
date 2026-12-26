export type PptCategory =
  | '全部'
  | 'GitHub开源精选'
  | '毕业答辩'
  | '开题/中期'
  | '课程汇报'
  | '学科竞赛'
  | '学术科研'
  | '竞选/社团'
  | '求职/述职';

export type PptCoverStyle = 'solid' | 'split' | 'minimal' | 'dark-tech' | 'editorial';
export type SlideLayoutType = 'standard' | 'two-col' | 'metrics' | 'timeline';

export interface PptSlideSpec {
  title: string;
  subtitle?: string;
  layout?: SlideLayoutType;
  bullets: string[];
  metrics?: { value: string; label: string }[];
  visualHint?: string;
}

export interface PptTemplateMeta {
  id: string;
  name: string;
  scene: Exclude<PptCategory, '全部'>;
  coverStyle: PptCoverStyle;
  accentColor: string;
  secondaryColor: string;
  bgColor: string;
  textColor: string;
  tags: string[];
  description: string;
  credit?: {
    repo: string;
    url: string;
    license: string;
  };
  slides: PptSlideSpec[];
}

export const PPT_CATEGORIES: PptCategory[] = [
  '全部',
  'GitHub开源精选',
  '毕业答辩',
  '开题/中期',
  '课程汇报',
  '学科竞赛',
  '学术科研',
  '竞选/社团',
  '求职/述职',
];

export const GITHUB_OSS_CREDITS = [
  {
    name: 'Marp Slides Template (Gaia / Uncover)',
    repo: 'codebytes/marp-slides-template',
    url: 'https://github.com/codebytes/marp-slides-template',
    license: 'MIT',
    desc: '经典 Markdown 幻灯片与 Gaia / Uncover 学术视觉规范',
  },
  {
    name: 'Marp Academic Slides Workflow',
    repo: 'christophdb/marp-slides-template',
    url: 'https://github.com/christophdb/marp-slides-template',
    license: 'MIT',
    desc: '极简大字报排版与自动化幻灯片视觉体系',
  },
  {
    name: 'TUM Slidev Academic Template',
    repo: 'tum-esm/slidev-template',
    url: 'https://github.com/tum-esm/slidev-template',
    license: 'MIT',
    desc: '慕尼黑工业大学（TUM）学术蓝科研演示框架',
  },
  {
    name: 'Slidev Core & Seriph Theme',
    repo: 'slidevjs/slidev',
    url: 'https://github.com/slidevjs/slidev',
    license: 'MIT',
    desc: '现代开发者与高校科研演示排版美学',
  },
  {
    name: 'AIMI-Lab University Marp Template',
    repo: 'aimi-lab/marp_slides_template',
    url: 'https://github.com/aimi-lab/marp_slides_template',
    license: 'MIT',
    desc: '瑞士伯尔尼大学实验室医学与人工智能学术模板风格',
  },
  {
    name: 'Slidev Templates Registry (Frankfurt)',
    repo: 'iridite/slidev-templates',
    url: 'https://github.com/iridite/slidev-templates',
    license: 'MIT',
    desc: '经典 Beamer Frankfurt 顶部导航栏学术答辩结构',
  },
];

export const PPT_TEMPLATES: PptTemplateMeta[] = [
  {
    id: 'oss-marp-gaia',
    name: 'Marp Gaia 暖沙学术风 · 论文答辩',
    scene: 'GitHub开源精选',
    coverStyle: 'editorial',
    accentColor: '1F2937',
    secondaryColor: 'D97706',
    bgColor: 'FFFBEB',
    textColor: '111827',
    tags: ['MIT开源致谢', '高对比暖沙'],
    description: '致敬 GitHub 高星 Marp Gaia 视觉体系：暖米底色配琥珀金饰条，含双栏架构页、数据指标页与时间轴页。',
    credit: {
      repo: 'codebytes/marp-slides-template',
      url: 'https://github.com/codebytes/marp-slides-template',
      license: 'MIT',
    },
    slides: [
      {
        title: '01 研究背景与核心问题',
        layout: 'two-col',
        visualHint: '建议在此插入：研究背景趋势图 / 痛点对比示意图',
        bullets: ['行业/学科当前面临的核心技术瓶颈', '现有主流方案的 3 个关键局限性', '本文提出的新思路与研究边界界定'],
      },
      {
        title: '02 核心方法与系统架构',
        layout: 'two-col',
        visualHint: '建议在此插入：总体系统架构图 / 模型网络结构图',
        bullets: ['总体架构分层设计与数据流向', '核心模块创新点与数学公式推导', '复杂度分析与工程落地可行性'],
      },
      {
        title: '03 核心实验量化成果',
        layout: 'metrics',
        metrics: [
          { value: '96.4%', label: '核心任务准确率 (+4.2%)' },
          { value: '2.3x', label: '推理/处理速度提升' },
          { value: '12,000+', label: '真实测试样本规模' },
        ],
        bullets: ['在 3 个公开基准数据集上全面超越 Baseline，消融实验验证各模块均正向有效。'],
      },
      {
        title: '04 工作里程碑与未来展望',
        layout: 'timeline',
        bullets: ['阶段一：文献调研与数据集清洗构建', '阶段二：核心算法实现与多轮消融实验', '阶段三：论文定稿、开源代码与答辩总结'],
      },
    ],
  },
  {
    id: 'oss-tum-blue',
    name: 'TUM 慕尼黑工大蓝 · 顶级理工科研',
    scene: 'GitHub开源精选',
    coverStyle: 'split',
    accentColor: '0065BD',
    secondaryColor: '64A0C8',
    bgColor: 'F8FAFC',
    textColor: '0F172A',
    tags: ['MIT开源致谢', 'TUM科研蓝'],
    description: '致敬慕尼黑工业大学开源 Slidev 模板配色（TUM Blue #0065BD），极适合工科/计算机/机械/电子答辩与组会。',
    credit: {
      repo: 'tum-esm/slidev-template',
      url: 'https://github.com/tum-esm/slidev-template',
      license: 'MIT',
    },
    slides: [
      {
        title: '01 Motivation & Research Gap',
        layout: 'two-col',
        visualHint: 'Insert Figure 1: Problem Formulation / Motivation',
        bullets: ['Why current state-of-the-art methods struggle in real-world scenarios', 'Core hypothesis and theoretical foundation of our work', 'Key contributions summarized in 3 concise takeaways'],
      },
      {
        title: '02 Methodology & Architecture',
        layout: 'two-col',
        visualHint: 'Insert Figure 2: Pipeline / System Overview Diagram',
        bullets: ['End-to-end architecture design and modular breakdown', 'Key optimization objective and algorithmic novelty', 'Implementation details & reproducibility setup'],
      },
      {
        title: '03 Benchmark & Evaluation Metrics',
        layout: 'metrics',
        metrics: [
          { value: '0.942', label: 'F1-Score (SOTA)' },
          { value: '-38%', label: 'Memory Footprint' },
          { value: '18 ms', label: 'Avg Inference Latency' },
        ],
        bullets: ['Evaluated across 4 standard benchmarks with statistical significance (p < 0.01).'],
      },
      {
        title: '04 Conclusion & Roadmap',
        layout: 'timeline',
        bullets: ['Completed: Core model verification & thesis draft', 'Ongoing: Open-source code release & documentation', 'Future: Cross-domain generalization & hardware deployment'],
      },
    ],
  },
  {
    id: 'oss-slidev-seriph',
    name: 'Slidev Seriph 杂志衬线 · 高级学术汇报',
    scene: 'GitHub开源精选',
    coverStyle: 'minimal',
    accentColor: '1E293B',
    secondaryColor: '0EA5E9',
    bgColor: 'FFFFFF',
    textColor: '0F172A',
    tags: ['MIT开源致谢', '极简画廊'],
    description: '致敬 Slidev 官方 Seriph 主题美学：超高留白、呼吸感强，自带双栏图文区与指标亮点卡片。',
    credit: {
      repo: 'slidevjs/slidev',
      url: 'https://github.com/slidevjs/slidev',
      license: 'MIT',
    },
    slides: [
      {
        title: '01 背景洞察与核心命题',
        layout: 'two-col',
        visualHint: '视觉区：放置一张高质感背景配图或核心概念模型',
        bullets: ['用一句话抛出整个汇报最核心的观点', '用 2~3 组事实数据支撑问题紧迫性', '清晰界定本次汇报的讨论范围'],
      },
      {
        title: '02 核心成果数据一览',
        layout: 'metrics',
        metrics: [
          { value: '3 大', label: '核心理论/方法突破' },
          { value: '85%', label: '关键流程效率提升' },
          { value: '100%', label: '实验可复现验证' },
        ],
        bullets: ['相比传统方案在准确性、稳定性与用户体验上均有显著提升。'],
      },
      {
        title: '03 实施路径与阶段成果',
        layout: 'timeline',
        bullets: ['第一阶段：问题定义与基线复现', '第二阶段：方案迭代与用户/实验验证', '第三阶段：成果沉淀与总结推广'],
      },
    ],
  },
  {
    id: 'oss-marp-uncover',
    name: 'Marp Uncover 极简大字报 · 演讲/路演',
    scene: 'GitHub开源精选',
    coverStyle: 'dark-tech',
    accentColor: '0F172A',
    secondaryColor: '38BDF8',
    bgColor: 'F8FAFC',
    textColor: '0F172A',
    tags: ['MIT开源致谢', '发布会风'],
    description: '致敬 Marp Uncover 主题：大字号强视觉冲击力，适合 TED 式课堂演讲、产品发布会与大赛总决赛路演。',
    credit: {
      repo: 'christophdb/marp-slides-template',
      url: 'https://github.com/christophdb/marp-slides-template',
      license: 'MIT',
    },
    slides: [
      {
        title: '01 痛点直击：为什么非做不可？',
        layout: 'two-col',
        visualHint: '建议放：真实用户吐槽截图 / 现场痛点实拍图',
        bullets: ['目标人群每天都在经历的高频痛点', '现有替代方案的 3 个致命短板', '我们的破局切入点：更轻、更快、零门槛'],
      },
      {
        title: '02 核心产品力与增长数据',
        layout: 'metrics',
        metrics: [
          { value: '10,000+', label: '首批种子覆盖人群' },
          { value: '98.5%', label: '内测用户满意度' },
          { value: '0 元', label: '学生基础版使用成本' },
        ],
        bullets: ['已跑通完整产品闭环，具备极强的校园自传播与口碑裂变能力。'],
      },
      {
        title: '03 未来 12 个月演进路线',
        layout: 'timeline',
        bullets: ['Q1：打磨核心 MVP 并完成校园种子试点', 'Q2：扩展全场景模板生态与多端协同', 'Q3：推进高校社团合作与大赛商业化落地'],
      },
    ],
  },
  {
    id: 'oss-aimi-swiss',
    name: 'AIMI-Lab 瑞士实验室红白 · 医学/AI科研',
    scene: 'GitHub开源精选',
    coverStyle: 'split',
    accentColor: 'B91C1C',
    secondaryColor: '1E293B',
    bgColor: 'FFFFFF',
    textColor: '111827',
    tags: ['MIT开源致谢', '瑞士极简红'],
    description: '致敬伯尔尼大学 AIMI-Lab 开源科研模板：经典瑞士红白几何配色，适合医学影像、生信、AI 顶会 Oral 汇报。',
    credit: {
      repo: 'aimi-lab/marp_slides_template',
      url: 'https://github.com/aimi-lab/marp_slides_template',
      license: 'MIT',
    },
    slides: [
      {
        title: '01 Clinical / Scientific Background',
        layout: 'two-col',
        visualHint: 'Insert Clinical / Experimental Dataset Sample Image',
        bullets: ['Clinical significance and real-world diagnostic challenge', 'Dataset cohort overview and annotation protocol', 'Primary research hypothesis'],
      },
      {
        title: '02 Quantitative Validation Results',
        layout: 'metrics',
        metrics: [
          { value: '0.968', label: 'AUROC Score' },
          { value: '94.1%', label: 'Sensitivity' },
          { value: 'N = 2,450', label: 'Multi-Center Cohort' },
        ],
        bullets: ['External validation confirms strong robustness across multi-center cohorts.'],
      },
      {
        title: '03 Study Timeline & Translational Impact',
        layout: 'timeline',
        bullets: ['Phase 1: Retrospective cohort curation & preprocessing', 'Phase 2: Model development & cross-validation', 'Phase 3: External validation & manuscript submission'],
      },
    ],
  },
  {
    id: 'oss-beamer-frankfurt',
    name: 'Beamer Frankfurt 经典顶栏 · 硕士/博士答辩',
    scene: 'GitHub开源精选',
    coverStyle: 'solid',
    accentColor: '1E3A5F',
    secondaryColor: '2563EB',
    bgColor: 'F8FAFC',
    textColor: '0F172A',
    tags: ['MIT开源致谢', 'Beamer经典'],
    description: '致敬经典 LaTeX Beamer Frankfurt 顶栏导航风格，严谨克制，深受高校理工/经管硕博导师青睐。',
    credit: {
      repo: 'iridite/slidev-templates',
      url: 'https://github.com/iridite/slidev-templates',
      license: 'MIT',
    },
    slides: [
      {
        title: '1. Introduction & Preliminaries',
        layout: 'two-col',
        visualHint: '建议放：核心数学符号表 / 问题形式化定义框',
        bullets: ['Formal problem statement and notation definitions', 'Summary of related literature and theoretical gaps', 'Main theorem / contribution preview'],
      },
      {
        title: '2. Main Results & Empirical Analysis',
        layout: 'metrics',
        metrics: [
          { value: 'O(n log n)', label: 'Time Complexity' },
          { value: '+5.8%', label: 'Accuracy Gain' },
          { value: '4 篇', label: '相关成果/专利支撑' },
        ],
        bullets: ['Theoretical error bounds align closely with large-scale empirical experiments.'],
      },
      {
        title: '3. Research Progression & Summary',
        layout: 'timeline',
        bullets: ['Chap 1-2: Literature foundation & theoretical modeling', 'Chap 3-4: Algorithm design & empirical validation', 'Chap 5: Conclusions, limitations & future work'],
      },
    ],
  },
  {
    id: 'defense-navy',
    name: '学院派深蓝 · 毕业答辩通用版',
    scene: '毕业答辩',
    coverStyle: 'solid',
    accentColor: '1E3A8A',
    secondaryColor: '3B82F6',
    bgColor: 'F8FAFC',
    textColor: '0F172A',
    tags: ['理工/文科通用', '国标稳重'],
    description: '经典深蓝学院风，涵盖背景、方法、实验、创新点、致谢黄金结构，答辩零失误。',
    slides: [
      { title: '01 研究背景与选题意义', bullets: ['行业/学科核心痛点与现实需求分析', '国内外研究现状梳理与现有方法局限', '本文的研究目标与核心切入点'] },
      { title: '02 总体方案与核心架构', bullets: ['系统/模型总体架构与核心模块设计', '关键算法原理与公式推导概要', '技术选型理由与工程实现路径'] },
      { title: '03 实验设计与结果对比', bullets: ['实验环境、数据集规模与评价指标', '与主流基线方法（Baseline）的量化对比', '消融实验与典型案例可视化分析'] },
      { title: '04 创新点总结与未来展望', bullets: ['创新点一：架构/方法层面的突破', '创新点二：核心指标提升 XX%，具备落地价值', '当前研究局限与后续改进方向'] },
      { title: '敬请各位评委老师批评指正', bullets: ['汇报完毕，感谢各位老师的指导与聆听！', 'Q & A 现场答辩交流'] },
    ],
  },
  {
    id: 'defense-crimson',
    name: '清华红/校庆红 · 庄重学术答辩',
    scene: '毕业答辩',
    coverStyle: 'split',
    accentColor: '991B1B',
    secondaryColor: 'DC2626',
    bgColor: 'FEF2F2',
    textColor: '1F2937',
    tags: ['文科/经管/法学', '高端大气'],
    description: '左右分栏庄重中国红配色，极适合人文社科、经管、法学、思政类本科/硕士毕业答辩。',
    slides: [
      { title: '一、选题缘起与研究问题', bullets: ['政策背景与社会热点问题切入', '核心研究问题（Research Question）界定', '理论贡献与实践指导意义'] },
      { title: '二、文献综述与理论框架', bullets: ['国内外核心学派观点演进脉络', '本文构建的理论分析框架与研究假设'] },
      { title: '三、研究方法与实证分析', bullets: ['样本选取、问卷/面板数据来源说明', '回归结果/案例编码分析与假设检验'] },
      { title: '四、研究结论与政策建议', bullets: ['核心实证结论归纳（3 点以内）', '面向政府/企业/行业的可操作对策建议'] },
      { title: '致谢与答辩交流', bullets: ['衷心感谢导师的悉心指导与评委老师的宝贵意见'] },
    ],
  },
  {
    id: 'defense-minimal',
    name: '极简留白灰 · 建筑/设计/艺术毕设',
    scene: '毕业答辩',
    coverStyle: 'minimal',
    accentColor: '18181B',
    secondaryColor: '71717A',
    bgColor: 'FFFFFF',
    textColor: '18181B',
    tags: ['设计/传媒/建筑', '高级极简'],
    description: '高留白画廊风排版，不抢作品风头，适合展示设计图纸、视觉海报、交互原型与调研影像。',
    slides: [
      { title: '01 Concept / 概念与灵感来源', bullets: ['前期田野调查与核心痛点洞察', '设计关键词提炼与视觉情绪板（Moodboard）'] },
      { title: '02 Process / 方案推演与迭代', bullets: ['草图构思 → 结构推演 → 最终定稿对比', '材质、色彩与交互逻辑的系统规范'] },
      { title: '03 Outcome / 最终作品展示', bullets: ['核心场景高清效果图 / 实物模型展示', '用户测试反馈与落地延展应用'] },
      { title: 'Thank You / 感谢聆听', bullets: ['欢迎各位评委老师提出宝贵建议'] },
    ],
  },
  {
    id: 'proposal-teal',
    name: '清新青绿 · 开题报告答辩',
    scene: '开题/中期',
    coverStyle: 'split',
    accentColor: '0F766E',
    secondaryColor: '14B8A6',
    bgColor: 'F0FDFA',
    textColor: '0F172A',
    tags: ['5分钟速讲', '逻辑清晰'],
    description: '聚焦“为什么做、怎么做、进度如何”，帮你 5 分钟向开题评委讲清课题可行性。',
    slides: [
      { title: '01 选题依据与研究现状', bullets: ['课题来源与拟解决的关键现实问题', '近 5 年代表性文献综述与研究空白'] },
      { title: '02 研究内容与技术路线', bullets: ['总体目标与 3 个子任务拆解', '核心方法与验证指标规划'] },
      { title: '03 难点分析与可行性保障', bullets: ['预期关键难点及备选应对方案', '数据、硬件与实验条件已具备情况'] },
      { title: '04 论文进度甘特图安排', bullets: ['第 1-4 周：文献精读与数据准备', '第 5-10 周：核心实验与结果分析', '第 11-14 周：论文撰写、查重与预答辩'] },
    ],
  },
  {
    id: 'midterm-indigo',
    name: '进度看板风 · 中期检查汇报',
    scene: '开题/中期',
    coverStyle: 'solid',
    accentColor: '3730A3',
    secondaryColor: '6366F1',
    bgColor: 'EEF2FF',
    textColor: '1E1B4B',
    tags: ['中期答辩', '进度量化'],
    description: '突出“已完成进度百分比、阶段性成果、遇到的问题与下阶段计划”，评委最爱看。',
    slides: [
      { title: '01 课题总体完成度概览', bullets: ['当前总体进度：70%（按开题计划稳步推进）', '已完成核心模块/实验数据采集与初步验证'] },
      { title: '02 阶段性核心成果展示', bullets: ['原型系统/实验代码已跑通核心流程', '关键指标初步结果截图与阶段分析'] },
      { title: '03 当前难点与解决对策', bullets: ['遇到的核心瓶颈与已尝试的排查方案', '下一步需要重点攻关的技术细节'] },
      { title: '04 后续倒排工期计划', bullets: ['冲刺阶段按周拆分任务，确保按期完成定稿'] },
    ],
  },
  {
    id: 'course-orange',
    name: '活力暖橙 · 小组课程作业汇报',
    scene: '课程汇报',
    coverStyle: 'editorial',
    accentColor: 'C2410C',
    secondaryColor: 'FB923C',
    bgColor: 'FFF7ED',
    textColor: '1C1917',
    tags: ['小组Pre', '自带分工页'],
    description: '专为大学通识课/专业课小组展示设计，自带清晰分工页、调研发现页与结论页。',
    slides: [
      { title: '团队成员与职责分工', bullets: ['组长：整体逻辑框架与现场演讲汇报', '资料组：文献检索、问卷设计与发放', '分析组：数据可视化与核心结论提炼'] },
      { title: '案例背景与问题切入', bullets: ['为什么选择这个现象/企业作为研究对象', '本组聚焦讨论的 3 个核心问题'] },
      { title: '调研数据与核心发现', bullets: ['有效问卷核心数据图表与趋势解读', '结合课堂理论模型的深度案例剖析'] },
      { title: '小组总结与思考启示', bullets: ['核心观点总结（提炼 3 条金句）', '参考文献与感谢聆听'] },
    ],
  },
  {
    id: 'course-forest',
    name: '森系墨绿 · 读书分享 / 文献精读',
    scene: '课程汇报',
    coverStyle: 'minimal',
    accentColor: '166534',
    secondaryColor: '22C55E',
    bgColor: 'F0FDF4',
    textColor: '14532D',
    tags: ['读书报告', '文史哲/思政'],
    description: '杂志排版感强，非常适合语文、历史、社会学、哲学、思政课的读书分享与经典精读。',
    slides: [
      { title: '01 书籍与作者背景', bullets: ['成书时代背景与作者核心学术立场', '全书核心主旨一句话概括'] },
      { title: '02 全书脉络与核心章节拆解', bullets: ['第一部分：问题提出与历史溯源', '第二部分：核心论点与精彩案例摘录'] },
      { title: '03 金句摘抄与个人批判思考', bullets: ['最具启发性的 2~3 段原文引述', '结合当代大学生生活的现实反思'] },
      { title: '04 延伸阅读推荐', bullets: ['同主题拓展书单与互动讨论问题'] },
    ],
  },
  {
    id: 'course-sky',
    name: '清爽天蓝 · 课程实验 / 案例复盘',
    scene: '课程汇报',
    coverStyle: 'split',
    accentColor: '0369A1',
    secondaryColor: '38BDF8',
    bgColor: 'F0F9FF',
    textColor: '0C4A6E',
    tags: ['理工实验', '商科案例'],
    description: '清爽明快的数据蓝配色，适合管理学案例分析、市场营销复盘或理工科课程大作业展示。',
    slides: [
      { title: '01 案例/实验背景概述', bullets: ['研究对象基本概况与核心目标', '分析维度与评估指标设定'] },
      { title: '02 核心流程与数据对比', bullets: ['关键步骤拆解与核心变量变化', '图表化呈现前后对比结果'] },
      { title: '03 复盘反思与优化方案', bullets: ['成功经验提炼与存在不足分析', '可落地的改进策略建议'] },
    ],
  },
  {
    id: 'comp-gold',
    name: '黑金商业路演 · 互联网+ / 挑战杯',
    scene: '学科竞赛',
    coverStyle: 'dark-tech',
    accentColor: 'B45309',
    secondaryColor: 'F59E0B',
    bgColor: 'FEFCE8',
    textColor: '1C1917',
    tags: ['国赛路演', '评委维度'],
    description: '严格对标大赛评审表：痛点 → 产品 → 技术壁垒 → 商业模式 → 财务 → 团队与社会价值。',
    slides: [
      { title: '01 行业痛点与市场空间', bullets: ['真实调研数据佐证的高频刚需痛点', 'TAM / SAM / SOM 市场规模测算'] },
      { title: '02 产品方案与核心技术壁垒', bullets: ['核心产品架构与实机演示截图', '专利/软著/算法优势与竞品对比矩阵'] },
      { title: '03 商业模式与盈利预测', bullets: ['清晰变现路径（B端/C端/订阅/增值）', '未来三年营收预测与盈亏平衡点'] },
      { title: '04 核心团队与落地成果', bullets: ['跨专业互补团队与导师资源背书', '已获试点合作、种子用户与社会带动效应'] },
    ],
  },
  {
    id: 'comp-cyber',
    name: '深空科技蓝 · 计算机设计 / 人工智能赛',
    scene: '学科竞赛',
    coverStyle: 'dark-tech',
    accentColor: '1D4ED8',
    secondaryColor: '06B6D4',
    bgColor: 'EFF6FF',
    textColor: '0F172A',
    tags: ['软件/AI竞赛', '极客科技'],
    description: '深色科技封面配高对比青蓝点缀，极适合计算机设计大赛、小程序赛、机器人与 AI 创新赛。',
    slides: [
      { title: '01 项目背景与技术挑战', bullets: ['现有系统在准确率/延迟/成本上的核心瓶颈', '本项目提出的技术创新思路'] },
      { title: '02 系统架构与算法亮点', bullets: ['前后端/云边端协同技术栈全景图', '核心模型改进点与性能 Benchmark 对比'] },
      { title: '03 现场 Demo 演示与压测数据', bullets: ['核心交互流程录屏/截图展示', '并发压测 QPS、响应耗时与稳定性表现'] },
      { title: '04 应用前景与开源生态', bullets: ['实际部署案例与未来版本演进路线'] },
    ],
  },
  {
    id: 'comp-mcm',
    name: '严谨学术青 · 数学建模（国赛/美赛）',
    scene: '学科竞赛',
    coverStyle: 'minimal',
    accentColor: '0E7490',
    secondaryColor: '22D3EE',
    bgColor: 'ECFEFF',
    textColor: '164E63',
    tags: ['数模答辩', '模型公式'],
    description: '专为数学建模答辩打造，清晰呈现问题重述、模型假设、求解算法、灵敏度分析与优缺点。',
    slides: [
      { title: '01 问题重述与合理假设', bullets: ['核心子问题拆解与关键变量符号表', '简化假设及其现实合理性说明'] },
      { title: '02 模型建立与求解算法', bullets: ['目标函数与约束条件数学表达', '求解算法流程与时间复杂度分析'] },
      { title: '03 灵敏度分析与模型检验', bullets: ['关键参数扰动下的结果稳定性检验', '模型优缺点客观评价与推广价值'] },
    ],
  },
  {
    id: 'research-slate',
    name: '极简实验室风 · 组会汇报 / 论文精读',
    scene: '学术科研',
    coverStyle: 'minimal',
    accentColor: '334155',
    secondaryColor: '64748B',
    bgColor: 'F8FAFC',
    textColor: '0F172A',
    tags: ['导师组会', '顶会Paper'],
    description: '高效直奔主题，适合每周科研组会汇报实验进展或精读 NeurIPS/CVPR/ACL/Nature 论文。',
    slides: [
      { title: 'Paper Overview / 论文核心速览', bullets: ['题目、作者、发表会议/期刊与代码开源地址', 'One-sentence Summary：一句话讲清核心贡献'] },
      { title: 'Method / 核心方法拆解', bullets: ['Motivation：为什么现有方法不行？', '核心模块结构图与关键损失函数设计'] },
      { title: 'Experiments / 实验结果与消融', bullets: ['主实验 SOTA 对比与关键消融结论', '值得借鉴的 Trick 与复现难点'] },
      { title: 'Next Plan / 下周实验计划', bullets: ['本周已完成实验结论与下周待验证假设'] },
    ],
  },
  {
    id: 'research-violet',
    name: '医学/生科紫 · 学术会议海报与口头报告',
    scene: '学术科研',
    coverStyle: 'split',
    accentColor: '6D28D9',
    secondaryColor: 'A78BFA',
    bgColor: 'F5F3FF',
    textColor: '2E1065',
    tags: ['生科/医药/化学', '学术会议'],
    description: '优雅科研紫配色，适配生物、医学、药学、材料化学等学科的学术年会口头汇报（Oral）。',
    slides: [
      { title: 'Background & Hypothesis', bullets: ['临床/科学问题背景与前期预实验发现', '本研究提出的核心科学假说'] },
      { title: 'Materials & Methods', bullets: ['实验分组设计、检测指标与统计方法'] },
      { title: 'Key Results & Discussion', bullets: ['核心机制通路图与显著性统计结果', '结论总结与未来转化研究方向'] },
    ],
  },
  {
    id: 'election-indigo',
    name: '现代靛蓝 · 班委 / 学生会竞选演说',
    scene: '竞选/社团',
    coverStyle: 'solid',
    accentColor: '4338CA',
    secondaryColor: '818CF8',
    bgColor: 'EEF2FF',
    textColor: '1E1B4B',
    tags: ['3分钟竞选', '干练真诚'],
    description: '3 分钟高效展示个人标签、过往履历与当选后的实事规划，不假大空、极易拉票。',
    slides: [
      { title: '01 你好，我是谁', bullets: ['个人基本信息、性格关键词与核心特长', '为什么想竞选这个岗位？'] },
      { title: '02 我的过往实践履历', bullets: ['曾组织/参与的校园活动与量化成果', '沟通协调、文案/设计/剪辑等加分技能'] },
      { title: '03 如果当选，我将做好这三件事', bullets: ['短期：高效对接通知与日常服务，绝不掉链子', '长期：策划 1~2 个同学真正喜欢的特色活动'] },
    ],
  },
  {
    id: 'club-coral',
    name: '青春珊瑚粉 · 社团招新 / 百团大战宣讲',
    scene: '竞选/社团',
    coverStyle: 'editorial',
    accentColor: 'BE123C',
    secondaryColor: 'FB7185',
    bgColor: 'FFF1F2',
    textColor: '4C0519',
    tags: ['社团招新', '年轻吸睛'],
    description: '活力醒目，适合社团招新宣讲、新生破冰会、志愿服务队介绍，附带活动精彩瞬间页。',
    slides: [
      { title: '我们是谁？为什么加入我们', bullets: ['社团定位、特色文化与历年荣誉墙', '在这里你能收获的技能、人脉与综测加分'] },
      { title: '年度王牌活动大盘点', bullets: ['大型品牌活动照片墙与往届精彩回顾', '日常例会/沙龙/团建氛围展示'] },
      { title: '部门介绍与招新方式', bullets: ['各部门职责简介与招新群二维码占位'] },
    ],
  },
  {
    id: 'career-slate',
    name: '大厂商务蓝 · 实习转正 / 校招述职答辩',
    scene: '求职/述职',
    coverStyle: 'split',
    accentColor: '0F172A',
    secondaryColor: '2563EB',
    bgColor: 'F8FAFC',
    textColor: '0F172A',
    tags: ['实习转正', 'STAR量化'],
    description: '专为大三/大四实习生转正答辩、秋招群面展示设计，突出业务价值、数据闭环与个人成长。',
    slides: [
      { title: '01 实习期工作全景与核心数据', bullets: ['入职时间、所属团队与核心负责业务线', '关键产出数据总览（效率/转化/稳定性指标）'] },
      { title: '02 重点项目深度复盘（STAR）', bullets: ['项目背景与核心难点（Situation & Task）', '个人主导的关键动作与量化业务收益（Action & Result）'] },
      { title: '03 沉淀思考与未来规划', bullets: ['实习期个人成长与不足反思', '如果转正，未来 3~6 个月的工作规划'] },
    ],
  },
];
