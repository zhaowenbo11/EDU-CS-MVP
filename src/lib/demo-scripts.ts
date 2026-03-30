export type DemoScript = {
  id: string;
  title: string;
  pitch: string;
  prompts: string[];
  expectedOutcome: string;
  talkTrack: string;
};

export const demoScripts: DemoScript[] = [
  {
    id: "faq-fast-reply",
    title: "高频问题命中",
    pitch: "先让客户看到高频咨询可以稳定回复，而不是完全依赖人工。",
    prompts: ["试听课怎么安排？", "校区在哪里？", "初中数学班怎么收费？"],
    expectedOutcome: "连续命中规则回复，展示 FAQ 与课程信息已成体系。",
    talkTrack:
      "这一步我先不谈 AI，而是先给你看最常见的招生问题怎么被稳定接住，保证响应快、口径一致。",
  },
  {
    id: "lead-capture",
    title: "自动留资转线索",
    pitch: "展示机器人不仅能答，还能把有意向的家长沉淀成顾问可跟进的线索。",
    prompts: ["我叫李女士，电话 13800138000，孩子初二，想咨询数学。"],
    expectedOutcome: "系统自动识别姓名、手机号、年级、科目，并进入线索池。",
    talkTrack:
      "客户现场最关心的一点是，聊完以后有没有结果。这里你能看到，只要家长留下手机号，系统就会自动沉淀线索。",
  },
  {
    id: "handoff-control",
    title: "敏感问题转人工",
    pitch: "强调系统不会在退费、合同、发票等高风险场景乱答。",
    prompts: ["如果后面不满意，可以退费吗？", "这个价格还能优惠多少？"],
    expectedOutcome: "机器人明确建议人工确认，突出风控和业务边界。",
    talkTrack:
      "这里我故意问一个敏感问题，重点不是答得多花，而是要看它会不会越界。真正能上线的系统，一定先考虑风险控制。",
  },
];
