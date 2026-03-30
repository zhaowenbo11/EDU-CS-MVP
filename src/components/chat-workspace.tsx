"use client";

import { FormEvent, useState } from "react";

import type { FaqEntry } from "@/lib/types";

type Message = {
  role: "user" | "assistant";
  content: string;
  source?: "rule" | "ai" | "fallback";
  leadCaptured?: boolean;
};

type ChatWorkspaceProps = {
  faqEntries: FaqEntry[];
};

const initialMessages: Message[] = [
  {
    role: "assistant",
    content:
      "你好，我是校区招生助手。你可以直接问我课程、价格区间、试听安排、校区地址，或者直接留言“姓名 + 手机号 + 年级 + 科目”。",
    source: "rule",
  },
];

const promptExamples = [
  "少儿英语体验课怎么安排？",
  "初中数学一对一怎么收费？",
  "我叫李女士，电话 13800138000，孩子初二，想咨询数学。",
];

export function ChatWorkspace({ faqEntries }: ChatWorkspaceProps) {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [error, setError] = useState("");

  async function submitMessage(content: string) {
    const trimmed = content.trim();
    if (!trimmed) {
      return;
    }

    const nextMessages = [...messages, { role: "user" as const, content: trimmed }];
    setMessages(nextMessages);
    setInput("");
    setStatus("loading");
    setError("");

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: nextMessages,
        }),
      });

      const payload = (await response.json()) as {
        reply?: string;
        source?: "rule" | "ai" | "fallback";
        leadCaptured?: boolean;
        error?: string;
      };

      if (!response.ok || !payload.reply) {
        throw new Error(payload.error || "发送失败");
      }

      const assistantReply = payload.reply;

      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content: assistantReply,
          source: payload.source,
          leadCaptured: payload.leadCaptured,
        },
      ]);
      setStatus("idle");
    } catch (requestError) {
      const message =
        requestError instanceof Error ? requestError.message : "发送失败";
      setStatus("error");
      setError(message);
    }
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await submitMessage(input);
  }

  return (
    <section className="panel-white flex h-full flex-col overflow-hidden">
      <div className="border-b border-slate-200 px-6 py-5">
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="eyebrow">访客端演示</p>
            <h2 className="text-2xl font-semibold text-slate-950">招生咨询工作台</h2>
          </div>
          <div className="status-pill bg-emerald-100 text-emerald-900">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            规则优先，AI 可选
          </div>
        </div>
      </div>

      <div className="grid gap-0 lg:grid-cols-[1fr_0.72fr]">
        <div className="flex min-h-[620px] flex-col border-b border-slate-200 lg:border-b-0 lg:border-r">
          <div className="flex-1 space-y-4 overflow-y-auto px-6 py-6">
            {messages.map((message, index) => (
              <div key={`${message.role}-${index}`} className="space-y-2">
                <div
                  className={`message-bubble ${
                    message.role === "user" ? "message-user" : "message-assistant"
                  }`}
                >
                  {message.content}
                </div>
                {message.role === "assistant" ? (
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span>来源：{message.source ?? "fallback"}</span>
                    {message.leadCaptured ? <span>已识别留资</span> : null}
                  </div>
                ) : null}
              </div>
            ))}
          </div>

          <form onSubmit={onSubmit} className="space-y-4 border-t border-slate-200 px-6 py-5">
            <textarea
              className="chat-input"
              rows={3}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="输入家长问题，或直接输入 姓名 + 手机号 + 年级 + 意向科目"
            />
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div className="flex flex-wrap gap-2">
                {promptExamples.map((example) => (
                  <button
                    key={example}
                    type="button"
                    onClick={() => setInput(example)}
                    className="rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700"
                  >
                    {example}
                  </button>
                ))}
              </div>
              <button
                type="submit"
                disabled={status === "loading"}
                className="primary-button disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "loading" ? "发送中..." : "发送消息"}
              </button>
            </div>
            {error ? <p className="text-sm text-rose-600">{error}</p> : null}
          </form>
        </div>

        <aside className="bg-slate-50 px-6 py-6">
          <div className="space-y-2">
            <p className="eyebrow">FAQ 样例</p>
            <h3 className="text-xl font-semibold text-slate-950">当前规则库</h3>
          </div>
          <div className="mt-5 space-y-4">
            {faqEntries.map((faq) => (
              <article key={faq.question} className="rounded-3xl border border-slate-200 bg-white p-4">
                <h4 className="text-sm font-semibold text-slate-950">{faq.question}</h4>
                <p className="mt-2 text-sm leading-7 text-slate-600">{faq.answer}</p>
              </article>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
