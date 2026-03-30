import { createLead, getCourses, getFaqEntries } from "@/lib/data";
import { demoProfile } from "@/lib/demo-profile";
import type { Course, FaqEntry } from "@/lib/types";

export type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

type AssistantReply = {
  reply: string;
  source: "rule" | "ai" | "fallback";
  leadCaptured: boolean;
};

type LeadCapture = {
  captured: boolean;
  name?: string;
  phone?: string;
  grade?: string;
  subject?: string;
};

const campusInfo =
  `当前默认校区为${demoProfile.campusName}，地址是${demoProfile.campusAddress}，接待时间为每天 ${demoProfile.campusHours}。如需交付到真实机构，可替换为对应校区信息。`;

const refundPolicy =
  "退费、合同、发票和收费争议都属于敏感问题，建议由人工顾问核对合同和课消情况后再回复。你可以先留下手机号，我安排顾问尽快回拨。";

const trialPolicy =
  "支持预约试听。你可以直接发送“姓名 + 手机号 + 年级 + 意向科目”，例如“李女士 13800138000 初二 数学”，我会先帮你登记，顾问随后确认试听时间。";

const systemPrompt = `你是教培机构的招生客服助理，只能基于提供的业务知识回答。
要求：
1. 不承诺提分、保过、包录取。
2. 涉及价格细节、退费、合同争议时，优先建议人工确认。
3. 语言简洁、专业，目标是引导试听预约和线索沉淀。
4. 信息不足时不要编造。`;

export async function buildAssistantReply(
  messages: ChatMessage[],
): Promise<AssistantReply> {
  const [courses, faqs] = await Promise.all([getCourses(), getFaqEntries()]);
  const lastUserMessage = [...messages].reverse().find((item) => item.role === "user");

  if (!lastUserMessage) {
    return {
      reply: "你好，可以直接问我课程、价格区间、试听安排、校区地址，或者直接发送“姓名 + 手机号 + 年级 + 科目”。",
      source: "fallback",
      leadCaptured: false,
    };
  }

  const lead = extractLead(lastUserMessage.content);
  if (lead.captured) {
    const matchedCourse = findCourseBySubject(lead.subject, courses);
    await createLead({
      name: lead.name ?? "家长",
      phone: lead.phone ?? "",
      grade: lead.grade,
      subject: lead.subject,
      course: matchedCourse?.name ?? null,
      channel: "website",
      owner: null,
      status: "新线索",
      note: "由聊天窗口自动识别录入",
    });

    return {
      reply: buildLeadCaptureReply(lead, matchedCourse?.name),
      source: "rule",
      leadCaptured: true,
    };
  }

  const ruleReply = matchRuleReply(lastUserMessage.content, courses, faqs);
  if (ruleReply) {
    return {
      reply: ruleReply,
      source: "rule",
      leadCaptured: false,
    };
  }

  if (process.env.OPENAI_API_KEY) {
    const aiReply = await generateWithOpenAI(messages, courses, faqs);
    if (aiReply) {
      return {
        reply: aiReply,
        source: "ai",
        leadCaptured: false,
      };
    }
  }

  return {
    reply:
      "这个问题当前规则库还没有完全覆盖。你可以先告诉我孩子年级、想咨询的科目和手机号，我先帮你登记，再由顾问继续跟进。",
    source: "fallback",
    leadCaptured: false,
  };
}

function extractLead(text: string): LeadCapture {
  const phoneMatch = text.match(/1[3-9]\d{9}/);
  const gradeMatch = text.match(
    /(学前|幼儿园|一年级|二年级|三年级|四年级|五年级|六年级|初一|初二|初三|高一|高二|高三)/,
  );
  const subjectMatch = text.match(/(英语|数学|语文|物理|化学|编程|Python|python)/);
  const namedIntroMatch = text.match(/(?:我叫|我是)([\u4e00-\u9fa5]{2,4})/);
  const generalNameMatch = text.match(/([\u4e00-\u9fa5]{2,4})(女士|先生|家长|同学)?/);

  if (!phoneMatch) {
    return { captured: false };
  }

  return {
    captured: true,
    phone: phoneMatch[0],
    grade: gradeMatch?.[0],
    subject: subjectMatch?.[0],
    name: namedIntroMatch?.[1] ?? generalNameMatch?.[0] ?? "家长",
  };
}

function buildLeadCaptureReply(lead: LeadCapture, courseName?: string) {
  const parts = [`已收到你的信息：${lead.name ?? "家长"} ${lead.phone ?? ""}`.trim()];

  if (lead.grade) {
    parts.push(`年级：${lead.grade}`);
  }

  if (lead.subject) {
    parts.push(`科目：${lead.subject}`);
  }

  if (courseName) {
    parts.push(`推荐优先了解：${courseName}`);
  }

  parts.push(
    "我会先按高意向线索登记，顾问会优先联系你确认课程匹配情况和试听时间。如果愿意，也可以继续补充孩子当前基础和方便到校的时段。",
  );

  return parts.join("\n");
}

function matchRuleReply(text: string, courses: Course[], faqs: FaqEntry[]) {
  const normalized = text.toLowerCase();

  if (
    normalized.includes("退费") ||
    normalized.includes("退款") ||
    normalized.includes("合同") ||
    normalized.includes("发票")
  ) {
    return refundPolicy;
  }

  if (
    normalized.includes("试听") ||
    normalized.includes("体验课") ||
    normalized.includes("试课") ||
    normalized.includes("预约")
  ) {
    return trialPolicy;
  }

  if (
    normalized.includes("校区") ||
    normalized.includes("地址") ||
    normalized.includes("位置") ||
    normalized.includes("怎么去")
  ) {
    return campusInfo;
  }

  if (
    normalized.includes("学费") ||
    normalized.includes("价格") ||
    normalized.includes("收费") ||
    normalized.includes("多少钱")
  ) {
    return "当前课程按班型和课时收费。少儿英语参考区间 2800-3600 元 / 24 课时，初中数学参考区间 3200-5200 元 / 20 课时，编程班参考区间 3999-6999 元 / 30 课时。正式报价建议结合班型和活动政策由顾问确认。";
  }

  if (
    normalized.includes("英语") ||
    normalized.includes("数学") ||
    normalized.includes("编程") ||
    normalized.includes("python")
  ) {
    const course = findCourse(normalized, courses);
    if (course) {
      return `${course.name}适合${course.audience}，${course.summary} 上课安排：${course.schedule}；收费参考：${course.price}。如果你告诉我孩子年级和当前基础，我可以继续帮你判断是否适合试听。`;
    }
  }

  const faqMatch = faqs.find((faq) =>
    faq.keywords.some((keyword) => normalized.includes(keyword.toLowerCase())),
  );

  return faqMatch?.answer ?? null;
}

function findCourse(normalized: string, courses: Course[]) {
  if (normalized.includes("英语")) {
    return courses.find((course) => course.name.includes("英语")) ?? null;
  }

  if (normalized.includes("数学")) {
    return courses.find((course) => course.name.includes("数学")) ?? null;
  }

  if (normalized.includes("编程") || normalized.includes("python")) {
    return (
      courses.find(
        (course) =>
          course.name.includes("编程") || course.summary.toLowerCase().includes("python"),
      ) ?? null
    );
  }

  return null;
}

function findCourseBySubject(subject: string | undefined, courses: Course[]) {
  if (!subject) {
    return null;
  }

  return findCourse(subject.toLowerCase(), courses);
}

function buildKnowledgeSummary(courses: Course[], faqs: FaqEntry[]) {
  return `
课程资料：
${courses
  .map(
    (course) =>
      `- ${course.name} | ${course.audience} | ${course.schedule} | ${course.price} | ${course.summary}`,
  )
  .join("\n")}

FAQ：
${faqs.map((faq) => `- ${faq.question}：${faq.answer}`).join("\n")}

校区：
- ${campusInfo}
`;
}

async function generateWithOpenAI(
  messages: ChatMessage[],
  courses: Course[],
  faqs: FaqEntry[],
) {
  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL || "gpt-5-mini",
      instructions: `${systemPrompt}\n\n业务知识：\n${buildKnowledgeSummary(courses, faqs)}`,
      input: messages.map((message) => ({
        role: message.role,
        content: message.content,
      })),
      text: {
        format: {
          type: "text",
        },
      },
    }),
  });

  if (!response.ok) {
    console.error("OpenAI error", await response.text());
    return null;
  }

  const payload = (await response.json()) as {
    output?: Array<{
      type: string;
      content?: Array<{
        type: string;
        text?: string;
      }>;
    }>;
  };

  const text = payload.output
    ?.flatMap((item) => item.content ?? [])
    .find((content) => content.type === "output_text")?.text;

  return text?.trim() || null;
}
