export type QuickScenario = {
  id: string;
  title: string;
  summary: string;
  prompts: string[];
  outcome: string;
};

export const quickScenarios: QuickScenario[] = [
  {
    id: "faq-fast-reply",
    title: "常见咨询回复",
    summary: "覆盖试听、校区、价格等高频问题，适合快速体验规则回复能力。",
    prompts: ["试听课怎么安排？", "校区在哪里？", "初中数学班怎么收费？"],
    outcome: "系统返回标准问答与课程信息，展示高频问题的接待效率。",
  },
  {
    id: "lead-capture",
    title: "线索自动登记",
    summary: "当访客留下联系方式后，系统自动抽取关键字段并沉淀线索。",
    prompts: ["我叫李女士，电话 13800138000，孩子初二，想咨询数学。"],
    outcome: "系统识别姓名、手机号、年级和科目，并进入线索池。",
  },
  {
    id: "handoff-control",
    title: "敏感问题分流",
    summary: "在退费、合同、优惠等高风险场景，系统会建议转人工确认。",
    prompts: ["如果后面不满意，可以退费吗？", "这个价格还能优惠多少？"],
    outcome: "系统保持风险边界，避免在敏感问题上自由发挥。",
  },
];
