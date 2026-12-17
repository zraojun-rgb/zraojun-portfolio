const STORAGE_BASE = `${import.meta.env.BASE_URL}assets`;

export const ASSETS = {
  avatar: `${STORAGE_BASE}/avatar.png`,
  robanLogo: `${STORAGE_BASE}/roban-logo.png`,
  tencentLogo: `${STORAGE_BASE}/tencent-logo.png`,
  yixinLogo: `${STORAGE_BASE}/yixin-logo.png`,
  githubLogo: "",
  resume: `${STORAGE_BASE}/raojun-resume.pdf`,
  resumeDocx: `${STORAGE_BASE}/raojun-resume.docx`,
};

export const PROFILE = {
  name: "周饶君",
  nameEn: "Zhou Raojun",
  role: "AI 产品 / 产品运营 / FDE",
  location: "北京 · 海淀",
  email: "zraojun@gmail.com",
  github: "https://github.com/zraojun-rgb",
  repository: "https://github.com/zraojun-rgb/talent-mapping-rag",
  availability: "每周 5 天 · 可连续实习 4 个月以上",
  introduction:
    "从真实业务问题出发，把需求、数据与 AI 能力连接成可使用、可验证、可迭代的产品。",
};

export type ExperienceCategory = "all" | "ai" | "fde" | "game" | "hr";

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  categories: Exclude<ExperienceCategory, "all">[];
  logoKey: "robanLogo" | "tencentLogo" | "yixinLogo";
  fallback: string;
  summary: string;
  achievements: string[];
  tags: string[];
  accent: string;
}

export const EXPERIENCE_FILTERS: {
  value: ExperienceCategory;
  label: string;
}[] = [
  { value: "all", label: "全部经历" },
  { value: "ai", label: "AI 产品" },
  { value: "fde", label: "FDE" },
  { value: "game", label: "游戏产品" },
  { value: "hr", label: "HR 数字化" },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "roban",
    company: "若伴机器人",
    role: "AI 产品实习生（兼 HRBP）",
    period: "2026.06 — 至今",
    categories: ["ai", "hr"],
    logoKey: "robanLogo",
    fallback: "若伴",
    summary:
      "同时参与 Family Agent 产品运营与 HR 数字化，把用户反馈、模型评测、合规上线和人才流程连接起来。",
    achievements: [
      "搭建内测种子用户运营机制，开发群机器人并接入 homeagent 指标后端，形成日报、海报与 badcase 收集闭环。",
      "编撰 64 道通用边界题，配合积分榜、奖励制度与深度访谈模板，支持产品评测和种子用户反馈。",
      "完成隐私政策、用户协议、个人信息收集清单、第三方信息共享清单 4 份核心文本；安全评估通过网信办审核，应用商店企业认证完成。",
      "完成 5 项学校 Mapping、4 项企业 Mapping，将方法开源为 GitHub Skill；协同 25 位候选人面试，推进 5 名实习生录用流程。",
      "打通招聘总表与面试邀请、提醒、评价 workflow，完成灰度和自动化校验；同步沉淀入职指引、入职小游戏与公司官网。",
    ],
    tags: ["产品运营", "模型评测", "增长准备", "招聘自动化", "AI 合规"],
    accent: "#c7f46b",
  },
  {
    id: "yixin-fde",
    company: "浙江省益新机械股份有限公司",
    role: "FDE（实习）· 数字化中心",
    period: "2025.07 — 2025.09",
    categories: ["fde"],
    logoKey: "yixinLogo",
    fallback: "益新",
    summary:
      "面向制造业务场景，将现场问题拆解为数据、模型与系统需求，推进知识助手从 PoC 到试运行。",
    achievements: [
      "对接生产、质量与设备团队，通过访谈和现场调研梳理设备点检、故障排查与知识检索流程，输出解决方案、PRD 与原型。",
      "使用 Python / SQL 清洗设备文档和历史维修记录，基于 RAG 搭建设备运维知识助手 PoC，围绕 Prompt、检索策略与引用溯源迭代评测。",
      "协同算法、后端和业务负责人推进接口联调、UAT 与上线试运行，制定验收口径、用户培训、部署文档和交付 SOP。",
    ],
    tags: ["业务调研", "RAG", "Python / SQL", "PoC", "UAT 交付"],
    accent: "#8ad8ce",
  },
  {
    id: "tencent",
    company: "腾讯（深圳）计算机有限公司",
    role: "游戏产品实习生 · 游戏产品部",
    period: "2025.12 — 2026.02",
    categories: ["game"],
    logoKey: "tencentLogo",
    fallback: "腾讯",
    summary:
      "围绕《FC足球世界》的玩法与运营功能，参与从玩家洞察到版本验收的产品迭代流程。",
    achievements: [
      "围绕新手引导、赛事活动和球员养成开展玩家访谈、问卷与竞品分析，提炼核心诉求并完成 PRD、功能流程图与交互原型。",
      "协同策划、开发和测试推进需求评审、排期、验收与上线，跟踪功能渗透率、活动参与率和留存等指标，结合反馈提出优化方案。",
    ],
    tags: ["玩家研究", "游戏策划", "PRD", "版本验收", "数据分析"],
    accent: "#70b7ff",
  },
];

export interface MetricItem {
  value: number;
  suffix: string;
  label: string;
  note: string;
}

export const METRICS: MetricItem[] = [
  { value: 9, suffix: " 项", label: "学校与企业 Mapping", note: "5 项学校 + 4 项企业" },
  { value: 25, suffix: " 位", label: "候选人面试协同", note: "重点方向招聘支持" },
  { value: 64, suffix: " 道", label: "通用边界评测题", note: "FA 内测评测沉淀" },
  { value: 4, suffix: " 份", label: "核心合规文本", note: "安全评估通过审核" },
];

export type ProjectCategory = "all" | "ai" | "operation" | "tool";

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  categories: Exclude<ProjectCategory, "all">[];
  tags: string[];
  status: string;
  link?: string;
  details: string[];
  steps?: string[];
  placeholder?: boolean;
}

export const PROJECT_FILTERS: { value: ProjectCategory; label: string }[] = [
  { value: "all", label: "全部作品" },
  { value: "ai", label: "AI / RAG" },
  { value: "operation", label: "产品运营" },
  { value: "tool", label: "数字化工具" },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "talent-mapping",
    title: "Talent Mapping RAG",
    subtitle: "具身智能 / VLA 领域的人才发现与 Mapping Skill",
    description:
      "从公开学术与代码平台发现人才，完成信息富集、跨源去重、证据验真、排序检索与人才库沉淀。",
    categories: ["ai", "tool"],
    tags: ["Python", "SQLite", "RAG", "arXiv", "GitHub API"],
    status: "开源项目",
    link: "https://github.com/zraojun-rgb/talent-mapping-rag",
    details: [
      "聚合 arXiv、GitHub、Semantic Scholar、OpenAlex 等公开来源，支持只有目标方向、没有候选人名单时的探索式人才发现。",
      "对公开联系方式与个人主页进行富集，查不到则留空、不猜测；通过中英文姓名跨源去重和证据分级提升结果可核验性。",
      "使用 SQLite 建立人才库，支持可切换的特征哈希 / SBERT 检索、入库、统计和导出，并可写回飞书、CSV 或本地 HTML 看板。",
    ],
    steps: ["多源发现", "信息富集", "去重验真", "向量检索", "人才库导出"],
  },
  {
    id: "fa-beta",
    title: "Family Agent 内测运营",
    subtitle: "从种子用户到模型评测与合规上线",
    description:
      "将内测群运营、badcase、边界题、用户激励和合规材料组合成一套可追踪的产品运营机制。",
    categories: ["ai", "operation"],
    tags: ["种子用户", "badcase", "内容安全", "增长分析"],
    status: "业务案例",
    details: [
      "建立种子用户群与每日运营节奏，通过群机器人、日报和海报持续收集问题反馈。",
      "设计积分榜与功能性奖励制度，配合深度访谈模板和 64 道通用边界题，支持内测评测。",
      "完成 4 份核心合规文本，推进安全评估与应用商店企业认证，并形成用户增长市场分析策划案。",
    ],
  },
  {
    id: "hr-automation",
    title: "招聘流程自动化",
    subtitle: "从分散表格到邀请—提醒—评价闭环",
    description:
      "以统一招聘总表为数据入口，联通面试协同 workflow，并将入职信息与人才 Mapping 沉淀为可复用工具。",
    categories: ["tool", "operation"],
    tags: ["Workflow", "招聘总表", "灰度校验", "知识库"],
    status: "业务案例",
    details: [
      "梳理招聘总表字段与权限规则，制作面试邀请、提醒、评价模板并联通 workflow。",
      "通过灰度试验和自动化校验确认流程可按规则触发与回收，而非停留在静态表格。",
      "同步更新入职指引、入职小游戏与公司官网，将重复支持事项转为标准内容。",
    ],
  },
  {
    id: "next-project",
    title: "下一件作品",
    subtitle: "作品集位置已预留",
    description:
      "这里可以继续加入产品 PRD、交互原型、数据分析看板或新的 AI 项目。",
    categories: ["ai", "operation", "tool"],
    tags: ["PRD", "Prototype", "Data", "AI Product"],
    status: "持续更新",
    details: [],
    placeholder: true,
  },
];

export const SKILL_GROUPS = [
  {
    title: "产品与业务",
    index: "01",
    skills: ["用户研究", "需求拆解", "PRD / 原型", "版本验收", "产品运营", "增长分析"],
  },
  {
    title: "AI 与数据",
    index: "02",
    skills: ["RAG / Agent", "Prompt 评测", "Python / SQL", "SQLite", "Dify / LangChain", "badcase 分析"],
  },
  {
    title: "交付与协作",
    index: "03",
    skills: ["PoC / UAT", "跨职能推进", "招聘自动化", "AI 合规", "内容策划", "复盘与 SOP"],
  },
];
