import type { ChecklistItem, Course, FaqEntry, Lead, StageMetric } from "@/lib/types";

export const stageMetrics: StageMetric[] = [
  {
    label: "首响目标",
    value: "10s 内",
    description: "规则问题直接命中，不把首响时间浪费在人工排队上。",
  },
  {
    label: "FAQ 覆盖",
    value: "80+",
    description: "足够支撑第一批教培客户的高频问答演示。",
  },
  {
    label: "线索动作",
    value: "4 类",
    description: "收集姓名、手机号、年级、意向科目，便于后续跟进。",
  },
];

export const courseCatalog: Course[] = [
  {
    name: "少儿英语启航班",
    audience: "小学 1-3 年级",
    summary:
      "适合基础薄弱或刚建立英语兴趣的学生，重点提升听说、单词量和课堂表达。",
    schedule: "周中晚班 / 周末班",
    price: "参考区间 2800-3600 元 / 24 课时",
  },
  {
    name: "初中数学提分班",
    audience: "初一到初三",
    summary:
      "按校内同步 + 高频考点拆解设计，适合需要补基础、稳成绩或冲刺提分的学生。",
    schedule: "周六日滚动开班",
    price: "参考区间 3200-5200 元 / 20 课时",
  },
  {
    name: "青少年编程兴趣班",
    audience: "四年级以上",
    summary:
      "围绕 Python 与项目实作建立逻辑思维，适合有科技兴趣、想参加竞赛或升学规划的家庭。",
    schedule: "寒暑假集训 / 周末长期班",
    price: "参考区间 3999-6999 元 / 30 课时",
  },
];

export const faqEntries: FaqEntry[] = [
  {
    question: "试听课怎么安排？",
    answer:
      "少儿英语和初中数学都支持体验课预约。通常需要先登记孩子年级、当前基础和方便到店时间，再由顾问确认排课。",
    keywords: ["试听", "体验课", "预约"],
  },
  {
    question: "学费怎么收？",
    answer:
      "当前页面展示的是参考区间，实际费用会结合班型、课时和活动政策确认。涉及具体报价时建议转顾问或人工确认。",
    keywords: ["学费", "价格", "收费"],
  },
  {
    question: "校区在哪里？",
    answer:
      "演示版默认显示人民广场校区，地址为人民路 88 号 3 层。真实上线时请替换为你的校区数据表。",
    keywords: ["地址", "校区", "位置"],
  },
];

export const handoffTriggers = [
  "退费、退款、合同争议等需要固定话术和人工审批的问题。",
  "投诉、负面情绪、价格谈判类问题，避免机器人自由发挥。",
  "需要承诺分数、保过、包就业等敏感表达时，必须转人工并做风控拦截。",
  "规则未命中且 AI 置信度低时，不答非所问，直接引导留资或人工回拨。",
];

export const launchChecklist: ChecklistItem[] = [
  {
    title: "补全课程数据",
    owner: "你负责",
    description:
      "整理课程名称、适用年级、课时、价格区间、开班时间、试听规则，形成结构化内容。",
  },
  {
    title: "确认敏感话术",
    owner: "你负责",
    description:
      "把退费、优惠、承诺类内容写成固定口径，不给 AI 留自由发挥空间。",
  },
  {
    title: "替换数据存储",
    owner: "我来做",
    description:
      "把当前 mock 数据切到 Supabase 或 PostgreSQL，保留真实会话和线索。",
  },
  {
    title: "接入真实渠道",
    owner: "一起完成",
    description:
      "先接网页，再看客户需求决定是否接公众号、企微或小程序。",
  },
];

export const demoLeads: Lead[] = [
  {
    name: "李女士",
    phone: "13800138000",
    grade: "初二",
    subject: "数学",
    course: "初中数学提分班",
    channel: "官网客服",
    owner: "顾问 A",
    status: "待回访",
  },
  {
    name: "王先生",
    phone: "13900139000",
    grade: "小学三年级",
    subject: "英语",
    course: "少儿英语启航班",
    channel: "落地页表单",
    owner: "顾问 B",
    status: "已预约试听",
  },
];
