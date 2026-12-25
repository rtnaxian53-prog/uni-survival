import { ResumeData, ResumeLayoutStyle } from '../types';

export type ResumeCategory = '全部' | '华丽尊享' | '互联网/科技' | '保研/考研' | '体制/商科' | '专业垂直/新手';

export interface ResumeTemplateMeta {
  id: string;
  name: string;
  category: Exclude<ResumeCategory, '全部'>;
  badge: string;
  layout: ResumeLayoutStyle;
  accent: string;
  gradientTo?: string;
  goldAccent?: string;
  data: ResumeData;
}

/**
 * Clean, friendly, copyright-free SVG portrait placeholder (data URI)
 * so every resume template looks complete with an embedded photo slot out of the box.
 */
export function makeDefaultAvatarSvg(bgHex: string, label = '一寸证件照'): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="320" viewBox="0 0 240 320">
    <rect width="240" height="320" fill="${bgHex}"/>
    <circle cx="120" cy="112" r="46" fill="#ffffff" fill-opacity="0.9"/>
    <path d="M42 288 C42 214 82 184 120 184 C158 184 198 214 198 288 Z" fill="#ffffff" fill-opacity="0.9"/>
    <text x="120" y="308" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#ffffff" fill-opacity="0.88">${label}</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export const RESUME_CATEGORIES: ResumeCategory[] = [
  '全部',
  '华丽尊享',
  '互联网/科技',
  '保研/考研',
  '体制/商科',
  '专业垂直/新手',
];

export const RESUME_TEMPLATES: ResumeTemplateMeta[] = [
  {
    id: 'luxury-black-gold',
    name: '黑金尊享 · 大厂高潜管培生',
    category: '华丽尊享',
    badge: '黑金渐变 · 华丽',
    layout: 'luxury',
    accent: '#0f172a',
    gradientTo: '#1e293b',
    goldAccent: '#f59e0b',
    data: {
      name: '陆星河',
      title: '求职意向：战略管培生 / 商业分析高潜人才（SP 冲刺）',
      phone: '138-8888-9999',
      email: 'xinghe.lu@university.edu.cn',
      location: '上海 / 北京 · 可随时到岗',
      school: '某某大学（985 / 双一流）',
      major: '工商管理 & 数据科学双学位 · 本科',
      graduation: '2027 届',
      gpa: '3.92 / 4.0（专业第 2 / 140）',
      summary: '兼具顶层战略视野与精细化数据落地能力，曾在头部科技与咨询机构核心项目组担任主力，擅长复杂业务破局。',
      photo: makeDefaultAvatarSvg('#b45309', '尊享形象照'),
      showPhoto: true,
      photoShape: 'rounded',
      experiences: [
        {
          id: 'e1',
          org: '某全球 500 强科技集团 · 战略发展部',
          role: 'CEO 办公室战略实习生',
          period: '2026.06 - 2026.09',
          bullets: [
            '独立主导 AI 终端生态竞品全景调研，输出 68 页高管决策简报，直接支撑 Q4 亿元级新业务立项。',
            '搭建跨部门 OKR 经营看板，将周度经营复盘数据整理耗时从 2 天压缩至 1.5 小时（效率提升 85%）。',
          ],
        },
      ],
      projects: [
        {
          id: 'p1',
          name: '亚太大学生商业精英挑战赛（全国总冠军）',
          role: '队长 & 首席商业架构师',
          period: '2026.03 - 2026.05',
          bullets: [
            '带领 4 人跨专业团队设计出海增长模型与财务测算方案，击败 320 支高校队伍斩获全国第一名。',
          ],
        },
      ],
      skills: '战略规划 / SQL / Python / Tableau / 财务估值建模 / 英语专八 & 雅思 8.0',
      awards: '国家奖学金（连续两年）、宝钢优秀学生奖、亚太商赛全国总冠军',
    },
  },
  {
    id: 'luxury-royal-violet',
    name: '星河暮紫 · 留学申请 / 外企名企',
    category: '华丽尊享',
    badge: '皇家暮紫 · 华丽',
    layout: 'luxury',
    accent: '#4c1d95',
    gradientTo: '#7c3aed',
    goldAccent: '#f472b6',
    data: {
      name: '沈清辞 · Claire Shen',
      title: 'Target: Global Strategy / Overseas Master Application (MSc)',
      phone: '+86 139-6666-8888',
      email: 'claire.shen@university.edu.cn',
      location: 'Shanghai / Hong Kong / London',
      school: '某某大学 · 国际商学院',
      major: '国际经济与贸易（全英班）· 本科',
      graduation: 'Class of 2027',
      gpa: '3.89 / 4.0（Top 3% · IELTS 8.0 · GMAT 740）',
      summary: '中英双语母语级表达，拥有海外名校交换与跨国快消/互联网核心品牌实战背景，兼具国际化视野与卓越领导力。',
      photo: makeDefaultAvatarSvg('#6d28d9', '国际形象照'),
      showPhoto: true,
      photoShape: 'circle',
      experiences: [
        {
          id: 'e1',
          org: '某欧洲顶级消费品集团 · 亚太品牌中心',
          role: 'Brand Marketing Intern',
          period: '2026.05 - 2026.09',
          bullets: [
            '协同巴黎总部与亚太 5 国团队落地秋季新品全球整合营销战役，全渠道曝光突破 1.2 亿次，ROI 达 4.6。',
            '主导 Z 世代消费者深度访谈（N=80），提炼 3 大核心产品卖点并应用于双十一主推礼盒设计。',
          ],
        },
      ],
      projects: [
        {
          id: 'p1',
          name: '伦敦政治经济学院（LSE）暑期学术交换项目',
          role: '优秀交换生（A+ Distinction）',
          period: '2025.07 - 2025.08',
          bullets: [
            '完成全英文定量计量经济学课程论文并获教授亲笔推荐信（Strong Recommendation）。',
          ],
        },
      ],
      skills: 'Bilingual (CN/EN) / Stata / R / SPSS / Bloomberg / Power BI / 跨文化沟通',
      awards: '国家公派优秀交换生奖学金、欧莱雅校园商赛全国四强、校级十佳大学生',
    },
  },
  {
    id: 'luxury-emerald-gold',
    name: '翡翠墨绿 · 顶级投行 / 咨询顾问',
    category: '华丽尊享',
    badge: '祖母绿金 · 华丽',
    layout: 'luxury',
    accent: '#064e3b',
    gradientTo: '#047857',
    goldAccent: '#fbbf24',
    data: {
      name: '江砚白',
      title: '求职意向：投资银行部（IBD）/ 管理咨询顾问（MBB）',
      phone: '137-7777-8888',
      email: 'yanbai.jiang@university.edu.cn',
      location: '北京 / 香港 · 通过 CFA Level II',
      school: '某某大学 · 光华/经管学院',
      major: '金融工程 · 本科',
      graduation: '2027 届',
      gpa: '3.90 / 4.0（专业前 5%）',
      summary: '高度结果导向，具备深厚的财务尽调、并购估值建模与顶级战略咨询项目交付经验，抗压能力极强。',
      photo: makeDefaultAvatarSvg('#047857', '精英证件照'),
      showPhoto: true,
      photoShape: 'rect',
      experiences: [
        {
          id: 'e1',
          org: '某头部券商投资银行部（TMT 组）',
          role: 'IBD 暑期实习生',
          period: '2026.06 - 2026.09',
          bullets: [
            '深度参与某半导体独角兽科创板 IPO 项目，独立完成 3 家核心可比公司估值模型与招股书行业章节撰写。',
            '协助完成 40+ 份核心客户与供应商财务核查底稿，零差错通过内核质控验收。',
          ],
        },
      ],
      projects: [
        {
          id: 'p1',
          name: '某新能源头部企业出海战略咨询模拟项目',
          role: 'Project Leader',
          period: '2026.01 - 2026.04',
          bullets: [
            '搭建欧洲市场进入路径与 5 年自由现金流折现模型，获 MBB 合伙人点评“具备准咨询顾问水准”。',
          ],
        },
      ],
      skills: 'DCF & LBO 估值建模 / Wind / Bloomberg / Python 量化 / CPA 过 4 科 / 雅思 7.5',
      awards: 'CFA 全球投资分析大赛中国区冠军、国家奖学金、校级优秀毕业生',
    },
  },
  {
    id: 'luxury-crimson-art',
    name: '落日绯红 · 艺术设计 / 品牌创意总监',
    category: '华丽尊享',
    badge: '绯红渐变 · 华丽',
    layout: 'luxury',
    accent: '#881337',
    gradientTo: '#e11d48',
    goldAccent: '#fde047',
    data: {
      name: '林栖月',
      title: '求职意向：品牌视觉设计师 / 交互体验设计 / 创意策划',
      phone: '139-5555-6666',
      email: 'qiyue.lin@university.edu.cn',
      location: '杭州 / 上海 · 作品集：zcool.com.cn/qiyue',
      school: '某某美术学院 / 设计学院',
      major: '视觉传达与交互设计 · 本科',
      graduation: '2027 届',
      gpa: '3.88 / 4.0（专业第 1）',
      summary: '拥有极具辨识度的现代东方美学与数字交互设计功底，作品屡获红点与全国大广赛金奖，擅长从品牌调性到落地全链路输出。',
      photo: makeDefaultAvatarSvg('#be123c', '艺术形象照'),
      showPhoto: true,
      photoShape: 'circle',
      experiences: [
        {
          id: 'e1',
          org: '某知名新锐美妆品牌 · 创意视觉中心',
          role: '品牌视觉设计实习生',
          period: '2026.05 - 2026.09',
          bullets: [
            '主导七夕限定礼盒全案视觉包装与 3D 动效宣发海报设计，上市 72 小时售罄 5 万套，GMV 破千万。',
            '建立品牌 Figma 设计组件库（200+ 规范组件），将营销物料出图周期缩短 45%。',
          ],
        },
      ],
      projects: [
        {
          id: 'p1',
          name: '《非遗新造》数字化互动艺术展（策展人 & 主视觉）',
          role: '主视觉设计师',
          period: '2025.10 - 2026.03',
          bullets: [
            '融合 C4D 动态字体与交互投影，展览吸引 1.8 万观众打卡，获德国红点概念设计奖（Red Dot）。',
          ],
        },
      ],
      skills: 'Figma / Cinema 4D / Blender / After Effects / Photoshop / Illustrator / AIGC 视觉工作流',
      awards: '德国红点概念设计奖、全国大学生广告艺术大赛国家级金奖、国家奖学金',
    },
  },
  {
    id: 'luxury-aurora-ai',
    name: '极光蔚蓝 · AI 算法 / 顶级科研科学家',
    category: '华丽尊享',
    badge: '极光蓝金 · 华丽',
    layout: 'luxury',
    accent: '#1e3a8a',
    gradientTo: '#0284c7',
    goldAccent: '#38bdf8',
    data: {
      name: '程景深',
      title: '求职意向：大模型算法工程师 / 多模态 AI 科研实习生',
      phone: '136-9999-8888',
      email: 'jingshen.cheng@university.edu.cn',
      location: '北京 / 深圳 · GitHub 2.4k+ Stars',
      school: '某某大学 · 人工智能学院（图灵班）',
      major: '计算机科学与技术 · 本科',
      graduation: '2027 届',
      gpa: '3.95 / 4.0（排名 1 / 160）',
      summary: '专注大语言模型推理加速与多模态 Agent 架构，以第一作者在顶会发表论文，具备千卡集群训练与开源项目维护经验。',
      photo: makeDefaultAvatarSvg('#0369a1', '科研形象照'),
      showPhoto: true,
      photoShape: 'rounded',
      experiences: [
        {
          id: 'e1',
          org: '某头部大模型实验室 · 基础模型研发组',
          role: '大模型算法实习生',
          period: '2026.04 - 2026.09',
          bullets: [
            '设计稀疏注意力与 KV-Cache 动态压缩策略，长文本（128K）推理吞吐提升 2.3x，显存占用降低 41%。',
            '主导开源评测基准工具开发，GitHub 上线 2 周获 2,400+ Stars，被多篇顶会论文引用。',
          ],
        },
      ],
      projects: [
        {
          id: 'p1',
          name: '多模态具身智能规划框架（NeurIPS 一作在投 / CVPR 录用）',
          role: '第一作者',
          period: '2025.09 - 2026.06',
          bullets: [
            '提出分层视觉-语言反思机制，在 4 项国际公开基准上超越现有 SOTA 平均 3.8 个百分点。',
          ],
        },
      ],
      skills: 'PyTorch / CUDA / Triton / C++ / Python / vLLM / DeepSpeed / Megatron-LM',
      awards: 'ACM-ICPC 亚洲区域赛金牌、国家奖学金、顶会 CVPR Oral 论文第一作者',
    },
  },
  {
    id: 'tech-dev',
    name: '互联网大厂研发实习',
    category: '互联网/科技',
    badge: 'STAR 量化成果',
    layout: 'classic',
    accent: '#2563eb',
    data: {
      name: '林远',
      title: '求职意向：前端开发实习生 / 全栈开发工程师',
      phone: '138-0000-8888',
      email: 'linyuan@university.edu.cn',
      location: '北京 / 可实习 4 个月',
      school: '某某大学（双一流）',
      major: '软件工程 · 本科',
      graduation: '2027 届',
      gpa: '3.78 / 4.0（专业前 10%）',
      summary: '具备扎实的前端工程能力与产品思维，熟悉 React / TypeScript，有校园高并发工具落地经验。',
      photo: makeDefaultAvatarSvg('#3b82f6'),
      showPhoto: true,
      photoShape: 'rect',
      experiences: [
        {
          id: 'e1',
          org: '某科技公司 · 效率工程部',
          role: '前端开发实习生',
          period: '2026.06 - 2026.09',
          bullets: [
            '负责内部文档协作平台核心编辑器重构，首屏加载耗时（LCP）从 2.8s 降至 1.1s（提升 60%）。',
            '封装 15+ 通用业务组件并编写文档，团队页面开发效率提升约 30%。',
          ],
        },
      ],
      projects: [
        {
          id: 'p1',
          name: '大学求生舱（校园一站式学习效率平台）',
          role: '发起人 & 全栈开发',
          period: '2026.02 - 至今',
          bullets: [
            '独立设计并上线 GPA 测算、课件考点提炼、论文/PPT 模板生成等 6 大模块，服务校内 2000+ 学生。',
            '采用纯浏览器端本地解析与文档生成技术，零服务器带宽成本，页面留存率 42%。',
          ],
        },
      ],
      skills: 'TypeScript / React / Tailwind CSS / Python / Git / SQL / CET-6（585）',
      awards: '国家励志奖学金（2025）、中国国际大学生创新大赛省级金奖、蓝桥杯省一等奖',
    },
  },
  {
    id: 'tech-pm',
    name: '互联网产品经理 / 运营实习',
    category: '互联网/科技',
    badge: '顶部横幅高颜值',
    layout: 'banner',
    accent: '#4f46e5',
    data: {
      name: '苏晴',
      title: '求职意向：AI 产品经理实习生 / 用户增长运营',
      phone: '136-1111-2222',
      email: 'suqing@university.edu.cn',
      location: '上海 / 杭州',
      school: '某某财经大学',
      major: '信息管理与信息系统 · 本科',
      graduation: '2027 届',
      gpa: '3.72 / 4.0（前 15%）',
      summary: '具备完整 0-1 产品需求调研、PRD 撰写与 A/B Test 数据复盘经验，对 AI 教育与效率工具有深入思考。',
      photo: makeDefaultAvatarSvg('#6366f1'),
      showPhoto: true,
      photoShape: 'rounded',
      experiences: [
        {
          id: 'e1',
          org: '某互联网教育公司 · 增长产品部',
          role: '产品经理实习生',
          period: '2026.05 - 2026.08',
          bullets: [
            '独立负责“期末冲刺打卡”裂变功能方案设计，撰写 12 页 PRD 并跟进研发测试上线，7 日拉新 1.8 万人。',
            '通过 SQL 漏斗分析定位付费转化流失节点，优化弹窗文案后次日转化率提升 4.2%。',
          ],
        },
      ],
      projects: [
        {
          id: 'p1',
          name: '校园二手书循环小程序（从 0 到 1 孵化）',
          role: '产品负责人',
          period: '2025.09 - 2026.04',
          bullets: [
            '访谈 60+ 校内同学提炼教材回收痛点，使用 Figma 输出高保真原型，首月成交 450+ 单。',
          ],
        },
      ],
      skills: 'Figma / Axure / SQL / Excel 数据透视 / Python 基础 / 需求分析与 PRD 撰写',
      awards: '全国大学生电子商务“三创赛”省一等奖、校级二等奖学金',
    },
  },
  {
    id: 'baoyan-academic',
    name: '保研 / 推免硕士学术简历',
    category: '保研/考研',
    badge: '突出科研与绩点',
    layout: 'academic',
    accent: '#0f766e',
    data: {
      name: '陈知行',
      title: '申请方向：人工智能 / 计算机应用技术（推免硕士）',
      phone: '139-0000-6666',
      email: 'chenzx@university.edu.cn',
      location: '目标院校：985 高校 / 中科院',
      school: '某某大学 · 计算机学院',
      major: '人工智能 · 本科',
      graduation: '2027.06 预计毕业',
      gpa: '3.91 / 4.0（排名 3 / 118，前 2.5%）',
      summary: '专业基础扎实，核心数学与专业课均分 93+，具备独立复现顶会论文与实验分析能力，英语读写流利。',
      photo: makeDefaultAvatarSvg('#0d9488'),
      showPhoto: true,
      photoShape: 'rect',
      experiences: [
        {
          id: 'e1',
          org: '智能信息处理实验室（指导教师：王教授）',
          role: '本科科研助理',
          period: '2025.09 - 至今',
          bullets: [
            '参与多模态文档理解课题，负责构建中文教材版面分析数据集（清洗标注 8,000+ 页面）。',
            '改进轻量级注意力融合模块，公开基准 F1 值提升 2.4%，以第二作者投稿 CCF-B 类会议。',
          ],
        },
      ],
      projects: [
        {
          id: 'p1',
          name: '国家级大学生创新创业训练计划（大创）',
          role: '项目负责人',
          period: '2025.05 - 2026.05',
          bullets: [
            '基于小样本学习实现科研文献核心结论自动抽取，已获软件著作权 1 项并以“优秀”结题。',
          ],
        },
      ],
      skills: 'PyTorch / Python / LaTeX / Linux / CET-6（612）/ 雅思 7.0',
      awards: '国家奖学金（2025）、全国大学生数学建模竞赛国家二等奖、校级三好学生标兵',
    },
  },
  {
    id: 'kaoyan-retest',
    name: '考研复试 · 导师最爱一页纸',
    category: '保研/考研',
    badge: '简洁直观突出初试分',
    layout: 'academic',
    accent: '#1e293b',
    data: {
      name: '陆嘉诚',
      title: '报考专业：电子信息（初试总分 392 · 专业第 5）',
      phone: '135-2222-3333',
      email: 'lujc@university.edu.cn',
      location: '政治 74 | 英一 78 | 数一 118 | 专业课 122',
      school: '某某理工大学',
      major: '自动化 · 本科',
      graduation: '2026 届',
      gpa: '3.55 / 4.0（无挂科，专业课均分 89）',
      summary: '初试数学与专业课基础扎实，本科期间动手能力强，熟悉嵌入式系统与机器学习基础，期待加入课题组深造。',
      photo: makeDefaultAvatarSvg('#334155'),
      showPhoto: true,
      photoShape: 'rect',
      experiences: [
        {
          id: 'e1',
          org: '本科毕业设计（指导教师：赵副教授）',
          role: '独立完成人',
          period: '2025.11 - 2026.05',
          bullets: [
            '课题：《基于轻量化视觉检测的智能巡检小车控制系统设计》，已完成硬件联调与仿真实验。',
            '在边缘端将目标检测帧率提升至 28 FPS，精度保持 91.5%，撰写完整英文摘要与实验报告。',
          ],
        },
      ],
      projects: [
        {
          id: 'p1',
          name: '全国大学生电子设计竞赛（省二等奖）',
          role: '算法与控制组长',
          period: '2025.07 - 2025.08',
          bullets: [
            '四天三夜独立完成 PID 闭环控制调参及上位机通信联调，顺利通过测评组全部指标验收。',
          ],
        },
      ],
      skills: 'C/C++ / Python / MATLAB / STM32 / OpenCV / CET-6（542）',
      awards: '全国大学生电子设计竞赛省二等奖、校级一等奖学金、优秀毕业生',
    },
  },
  {
    id: 'gov-soe',
    name: '国企 / 央企 / 选调生校招',
    category: '体制/商科',
    badge: '稳重政企规范风',
    layout: 'classic',
    accent: '#1e3a8a',
    data: {
      name: '周文博',
      title: '应聘岗位：综合管理岗 / 信息科技岗（中共党员）',
      phone: '137-0000-9999',
      email: 'zhouwb@university.edu.cn',
      location: '中共党员 · 籍贯：江苏南京',
      school: '某某大学',
      major: '行政管理 / 信息管理 · 本科',
      graduation: '2027 届',
      gpa: '3.68 / 4.0（无挂科记录）',
      summary: '中共党员，文字功底扎实，熟悉公文写作与数据分析，有丰富的学生干部与大型活动统筹经验。',
      photo: makeDefaultAvatarSvg('#1d4ed8'),
      showPhoto: true,
      photoShape: 'rect',
      experiences: [
        {
          id: 'e1',
          org: '校团委宣传部 / 学院学生会',
          role: '副部长 / 班长',
          period: '2024.09 - 2026.06',
          bullets: [
            '统筹组织迎新晚会、校级辩论赛等大型活动 10 余场，协调预算与 80+ 志愿者，零失误落地。',
            '负责学院年度工作总结与新闻通稿撰写，累计在官方平台发布推文 40 余篇。',
          ],
        },
      ],
      projects: [
        {
          id: 'p1',
          name: '暑期“三下乡”乡村振兴数字化调研实践团',
          role: '队长',
          period: '2025.07 - 2025.08',
          bullets: [
            '带队深入 6 个乡镇完成 420 份有效问卷访谈，撰写 1.5 万字调研报告获校级社会实践一等奖。',
          ],
        },
      ],
      skills: '公文写作 / Excel 数据透视 / PowerPoint / Python / 计算机二级 / CET-6',
      awards: '省级优秀学生干部、校级一等奖学金（连续两年）、暑期社会实践先进个人',
    },
  },
  {
    id: 'finance-consulting',
    name: '金融 / 券商 / 咨询 / 四大商科',
    category: '体制/商科',
    badge: '双栏侧边商务精英',
    layout: 'sidebar',
    accent: '#0f172a',
    data: {
      name: '顾言',
      title: '求职意向：行研实习生 / 审计与财务咨询',
      phone: '138-5555-7777',
      email: 'guyan@university.edu.cn',
      location: '上海 / 深圳 · 通过 CPA 会计/财管',
      school: '某某财经大学',
      major: '金融学（CFA 方向）· 本科',
      graduation: '2027 届',
      gpa: '3.82 / 4.0（前 8%）',
      summary: '具备扎实的财务报表分析、DCF 估值建模与行业研究能力，抗压能力强，英语听说读写流利。',
      photo: makeDefaultAvatarSvg('#1e293b'),
      showPhoto: true,
      photoShape: 'rounded',
      experiences: [
        {
          id: 'e1',
          org: '某头部证券研究所 · 新能源与汽车组',
          role: '行业研究实习生',
          period: '2026.06 - 2026.09',
          bullets: [
            '使用 Wind 与 Choice 搜集整理 20+ 上市公司季报数据，协助撰写深度行业研报 2 篇（共 45 页）。',
            '独立搭建重点标的财务预测与 DCF 估值模型，整理专家纪要 15 份并提炼核心投资逻辑。',
          ],
        },
      ],
      projects: [
        {
          id: 'p1',
          name: '全国大学生商业案例分析大赛（华东区一等奖）',
          role: '财务建模负责人',
          period: '2025.10 - 2025.12',
          bullets: [
            '针对消费品企业出海战略完成市场测算与三年盈利预测，获评委“最具落地性财务方案”。',
          ],
        },
      ],
      skills: 'Wind / Choice / Excel 财务建模 / Python / Stata / 证券从业资格 / 雅思 7.5',
      awards: 'CFA Institute Research Challenge 区域优胜奖、校级特等奖学金',
    },
  },
  {
    id: 'design-media',
    name: '设计 / 新媒体 / 传媒创意',
    category: '专业垂直/新手',
    badge: '侧栏撞色视觉风',
    layout: 'sidebar',
    accent: '#be123c',
    data: {
      name: '许念',
      title: '求职意向：UI/UX 设计实习生 / 新媒体内容运营',
      phone: '139-3333-4444',
      email: 'xunian@university.edu.cn',
      location: '作品集：behance.net/xunian',
      school: '某某传媒大学',
      major: '数字媒体艺术 · 本科',
      graduation: '2027 届',
      gpa: '3.75 / 4.0',
      summary: '兼具审美敏感度与新媒体网感，擅长品牌视觉、Figma 交互设计与爆款短视频策划剪辑。',
      photo: makeDefaultAvatarSvg('#e11d48'),
      showPhoto: true,
      photoShape: 'circle',
      experiences: [
        {
          id: 'e1',
          org: '某新消费品牌 · 品牌创意部',
          role: '视觉与新媒体实习生',
          period: '2026.04 - 2026.08',
          bullets: [
            '独立策划并制作小红书图文/短视频 30+ 篇，产出 3 篇万赞爆文，账号单月净增粉 1.2 万。',
            '参与 618 大促主视觉与 H5 专题页设计，点击转化率较往期提升 22%。',
          ],
        },
      ],
      projects: [
        {
          id: 'p1',
          name: '校官方微信公众号视觉改版项目',
          role: '视觉主编',
          period: '2025.03 - 2026.03',
          bullets: [
            '重构推文视觉规范与封面模板体系，单篇平均阅读量由 2,500 提升至 6,800+。',
          ],
        },
      ],
      skills: 'Figma / Photoshop / Illustrator / Premiere / 剪映 / After Effects / 摄影',
      awards: '全国大学生广告艺术大赛省级一等奖、学院十佳设计师',
    },
  },
  {
    id: 'teacher-edu',
    name: '师范 / 教资 / 中小学教师应聘',
    category: '专业垂直/新手',
    badge: '亲和暖色横幅风',
    layout: 'banner',
    accent: '#c2410c',
    data: {
      name: '沈悦',
      title: '应聘岗位：高中语文教师（已持高中语文教资 · 普通话二甲）',
      phone: '136-8888-1234',
      email: 'shenyue@university.edu.cn',
      location: '普通话二级甲等 · 汉语言文学（师范）',
      school: '某某师范大学',
      major: '汉语言文学（师范）· 本科',
      graduation: '2027 届',
      gpa: '3.84 / 4.0（专业前 6%）',
      summary: '热爱教育事业，课堂表现力强，擅长情境式教学与作文批改辅导，具备完整重点中学顶岗实习经历。',
      photo: makeDefaultAvatarSvg('#ea580c'),
      showPhoto: true,
      photoShape: 'rounded',
      experiences: [
        {
          id: 'e1',
          org: '某某市第一中学（省重点）',
          role: '高二语文实习教师 & 实习班主任',
          period: '2026.03 - 2026.06',
          bullets: [
            '独立承担 2 个班级共 48 节新授课与复习课教学任务，所带班级期中语文均分提升 4.5 分。',
            '策划主题班会 4 次，协助班主任开展家校沟通与后进生一对一谈心帮扶。',
          ],
        },
      ],
      projects: [
        {
          id: 'p1',
          name: '暑期公益支教团（乡村中学语文组长）',
          role: '教研组长',
          period: '2025.07 - 2025.08',
          bullets: [
            '编写趣味古诗词校本课程讲义 1 册，累计授课 60 课时，获当地教育局优秀支教志愿者表彰。',
          ],
        },
      ],
      skills: '高中语文教师资格证 / 普通话二级甲等 / 粉笔字与板书设计 / 希沃白板 / PPT 课件制作',
      awards: '全国师范生教学技能竞赛二等奖、校级优秀师范生、一等奖学金',
    },
  },
  {
    id: 'medical-bio',
    name: '医学 / 护理 / 生物医药',
    category: '专业垂直/新手',
    badge: '洁净专业翠绿风',
    layout: 'classic',
    accent: '#047857',
    data: {
      name: '唐安宁',
      title: '应聘岗位：临床医学 / 医药研发助理（CR/CRA 实习）',
      phone: '138-6666-5432',
      email: 'tanganning@university.edu.cn',
      location: '已通过执业医师/护士资格考试备考中',
      school: '某某医科大学',
      major: '临床医学 / 生物制药 · 本科',
      graduation: '2027 届',
      gpa: '3.76 / 4.0',
      summary: '严谨细致、责任心强，熟悉三甲医院临床轮转规范与分子生物学常规实验操作，具备良好医患沟通能力。',
      photo: makeDefaultAvatarSvg('#059669'),
      showPhoto: true,
      photoShape: 'rect',
      experiences: [
        {
          id: 'e1',
          org: '某某大学附属第一医院（三甲）',
          role: '临床轮转实习生（内科 / 外科）',
          period: '2025.09 - 2026.06',
          bullets: [
            '在带教老师指导下完成 120+ 份规范病历书写、日常查房记录及患者入院宣教工作。',
            '严格执行无菌操作规范，协助完成常见临床诊疗操作，获科室年度“优秀实习生”评定。',
          ],
        },
      ],
      projects: [
        {
          id: 'p1',
          name: '大学生基础医学创新研究实验设计大赛',
          role: '核心实验成员',
          period: '2025.04 - 2025.11',
          bullets: [
            '独立完成 PCR、Western Blot 与细胞培养等实验流程，使用 GraphPad Prism 完成统计作图。',
          ],
        },
      ],
      skills: '规范病历书写 / SPSS / GraphPad Prism / PCR & 细胞培养 / PubMed 文献检索 / CET-6',
      awards: '附属医院优秀实习生、基础医学创新大赛省级二等奖、校级二等奖学金',
    },
  },
  {
    id: 'freshman-starter',
    name: '大一大二零实习 · 校园潜力版',
    category: '专业垂直/新手',
    badge: '没实习也能写饱满',
    layout: 'sidebar',
    accent: '#0284c7',
    data: {
      name: '赵子墨',
      title: '求职意向：第一份暑期实习 / 校园兼职助教',
      phone: '137-9999-1010',
      email: 'zhaozm@university.edu.cn',
      location: '大二在读 · 暑期可全职实习 2 个月',
      school: '某某大学',
      major: '数据科学与大数据技术 · 本科',
      graduation: '2028 届',
      gpa: '3.69 / 4.0（高数 92 / Python 95）',
      summary: '学习驱动力强，虽然暂无企业实习经历，但通过课程大作业、学科竞赛和社团实践积累了扎实的实战与协作能力。',
      photo: makeDefaultAvatarSvg('#0ea5e9'),
      showPhoto: true,
      photoShape: 'circle',
      experiences: [
        {
          id: 'e1',
          org: '校计算机协会 · 技术部',
          role: '干事',
          period: '2025.09 - 至今',
          bullets: [
            '面向全校新生开展 3 场 Python 与 Office 效率工具公益讲座，累计覆盖 260+ 人次，好评率 98%。',
            '协助维护协会官网与活动报名表单，解决同学装机与软件报错问题 80 余次。',
          ],
        },
      ],
      projects: [
        {
          id: 'p1',
          name: '《Python 数据分析》课程大作业（96 分全班第一）',
          role: '独立完成',
          period: '2026.03 - 2026.05',
          bullets: [
            '爬取并清洗某招聘网站 10,000 条校招岗位数据，使用 Matplotlib 绘制薪资与技能词云分析报告。',
          ],
        },
      ],
      skills: 'Python / SQL / Excel / PowerPoint / Markdown / 大学英语四级（590）',
      awards: '校级二等奖学金、数学竞赛校级一等奖、优秀社团干事',
    },
  },
];
