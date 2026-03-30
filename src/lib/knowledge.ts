import type { ChecklistItem, Course, FaqEntry, Lead, StageMetric } from "@/lib/types";

export const stageMetrics: StageMetric[] = [
  {
    label: "首响目标",
    value: "10 秒内",
    description: "高频问题优先走规则回复，避免客户等待人工排队。",
  },
  {
    label: "FAQ 覆盖",
    value: "12 条",
    description: "覆盖试听、价格、地址、排课、退费等常见咨询口径。",
  },
  {
    label: "自动留资字段",
    value: "4 类",
    description: "自动识别姓名、手机号、年级、意向科目，便于顾问跟进。",
  },
  {
    label: "演示价值",
    value: "1 套闭环",
    description: "从访客咨询到线索沉淀、FAQ 维护、顾问接管都能现场演示。",
  },
];

export const courseCatalog: Course[] = [
  {
    name: "少儿英语启航班",
    audience: "小学 1-3 年级",
    summary:
      "适合英语基础薄弱、希望建立学习兴趣和表达自信的孩子，重点提升听说、词汇和课堂互动能力。",
    schedule: "周中晚班 / 周末班",
    price: "参考区间 2800-3600 元 / 24 课时",
    displayOrder: 1,
  },
  {
    name: "初中数学提分班",
    audience: "初一到初三",
    summary:
      "围绕校内同步和高频考点拆解设计，适合需要补基础、稳成绩或阶段提分的学生。",
    schedule: "周六日滚动开班",
    price: "参考区间 3200-5200 元 / 20 课时",
    displayOrder: 2,
  },
  {
    name: "青少年编程兴趣班",
    audience: "四年级及以上",
    summary:
      "以 Python 和项目实践为主线，培养逻辑思维、动手能力和科技素养，适合升学规划或竞赛启蒙。",
    schedule: "寒暑假集训 / 周末长期班",
    price: "参考区间 3999-6999 元 / 30 课时",
    displayOrder: 3,
  },
];

export const faqEntries: FaqEntry[] = [
  {
    question: "试听课怎么安排？",
    answer:
      "支持预约试听。通常会先登记孩子年级、当前基础和方便到校的时间，再由课程顾问确认班型和具体试听时段。",
    keywords: ["试听", "体验课", "预约", "试课"],
    displayOrder: 1,
    active: true,
  },
  {
    question: "学费怎么收？",
    answer:
      "当前页面展示的是参考价格区间，正式报价会结合班型、课时和当期活动政策确认，敏感报价建议由顾问一对一说明。",
    keywords: ["学费", "价格", "收费", "多少钱"],
    displayOrder: 2,
    active: true,
  },
  {
    question: "校区在哪里？",
    answer:
      "演示版默认展示人民广场校区，地址为人民路 88 号 3 层，接待时间为每天 09:30-20:30。上线时可替换成真实校区信息。",
    keywords: ["地址", "校区", "位置", "怎么去"],
    displayOrder: 3,
    active: true,
  },
  {
    question: "一个班多少人？",
    answer:
      "演示版默认小班课 6-12 人，一对一和小组课也可配置。正式对外口径建议根据你的真实产品线调整。",
    keywords: ["班额", "多少人", "小班", "一对一"],
    displayOrder: 4,
    active: true,
  },
  {
    question: "可以补课或请假吗？",
    answer:
      "补课和请假规则建议统一用固定口径回复，避免顾问个人理解不一致。演示时可先引导家长留下手机号，由顾问核实班型后回复。",
    keywords: ["补课", "请假", "调课"],
    displayOrder: 5,
    active: true,
  },
];

export const handoffTriggers = [
  "涉及退费、合同争议、发票等敏感问题时，直接转人工顾问处理。",
  "客户出现投诉、情绪激动或明显议价场景时，不让机器人自由发挥。",
  "任何“保分”“包过”“包录取”类表述都必须拦截，由人工统一口径回复。",
  "规则未命中且 AI 无把握时，优先引导留资，再由顾问跟进。",
];

export const launchChecklist: ChecklistItem[] = [
  {
    title: "替换真实课程资料",
    owner: "你负责",
    description:
      "把课程名称、适用年级、课时、价格区间、开班时间和试听规则整理成结构化数据。",
  },
  {
    title: "补全敏感话术口径",
    owner: "你负责",
    description:
      "把退费、优惠、价格谈判、合同承诺等内容整理成统一回复，不给机器人自由发挥空间。",
  },
  {
    title: "落 Supabase 正式库",
    owner: "我负责",
    description:
      "将当前 mock 数据切到 Supabase，保留真实 FAQ、线索和后台修改记录。",
  },
  {
    title: "接入真实渠道",
    owner: "一起完成",
    description:
      "先跑通网页演示，再根据客户需求决定是否接公众号、企业微信或小程序。",
  },
];

export const demoLeads: Lead[] = [
  {
    id: "lead-demo-1",
    name: "李女士",
    phone: "13800138000",
    grade: "初二",
    subject: "数学",
    course: "初中数学提分班",
    channel: "官网客服",
    owner: "顾问 A",
    status: "待回访",
    note: "家长重点关注提分速度，倾向周末试听。",
    createdAt: "2026-03-27T09:15:00+08:00",
  },
  {
    id: "lead-demo-2",
    name: "王先生",
    phone: "13900139000",
    grade: "小学三年级",
    subject: "英语",
    course: "少儿英语启航班",
    channel: "落地页表单",
    owner: "顾问 B",
    status: "已预约试听",
    note: "已预约周六上午试听，孩子英语基础一般。",
    createdAt: "2026-03-27T10:40:00+08:00",
  },
  {
    id: "lead-demo-3",
    name: "张家长",
    phone: "13700137000",
    grade: "五年级",
    subject: "编程",
    course: "青少年编程兴趣班",
    channel: "朋友圈转介绍",
    owner: "顾问 A",
    status: "已联系",
    note: "孩子对 Python 感兴趣，家长想先了解班额和上课频次。",
    createdAt: "2026-03-27T13:20:00+08:00",
  },
  {
    id: "lead-demo-4",
    name: "周女士",
    phone: "13600136000",
    grade: "初一",
    subject: "数学",
    course: "初中数学提分班",
    channel: "官网客服",
    owner: "顾问 C",
    status: "新线索",
    note: "刚完成自动留资，尚未人工回访。",
    createdAt: "2026-03-27T15:05:00+08:00",
  },
  {
    id: "lead-demo-5",
    name: "陈先生",
    phone: "13500135000",
    grade: "小学二年级",
    subject: "英语",
    course: "少儿英语启航班",
    channel: "抖音私信导流",
    owner: "顾问 B",
    status: "已成交",
    note: "试听后已报名 24 课时班。",
    createdAt: "2026-03-28T11:00:00+08:00",
  },
];
