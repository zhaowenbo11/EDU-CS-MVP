"use client";

import { FormEvent, useMemo, useState } from "react";

import { quickScenarios } from "@/lib/demo-scripts";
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
      "你好，我是校区招生助理。你可以直接咨询课程、价格区间、试听安排、校区地址，或发送“姓名 + 手机号 + 年级 + 科目”进行登记。",
    source: "rule",
  },
];

const promptExamples = [
  "少儿英语试听课怎么安排？",
  "初中数学班怎么收费？",
  "我叫李女士，电话 13800138000，孩子初二，想咨询数学。",
];

const sourceLabelMap = {
  rule: "规则命中",
  ai: "AI 补充",
  fallback: "兜底回复",
} as const;

export function ChatWorkspace({ faqEntries }: ChatWorkspaceProps) {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [error, setError] = useState("");
  const [selectedScenarioId, setSelectedScenarioId] = useState(quickScenarios[0]?.id ?? "");

  const selectedScenario = useMemo(
    () =>
      quickScenarios.find((scenario) => scenario.id === selectedScenarioId) ??
      quickScenarios[0],
    [selectedScenarioId],
  );

  async function submitMessage(content: string, baseMessages?: Message[]) {
    const trimmed = content.trim();
    if (!trimmed) {
      return baseMessages ?? messages;
    }

    const previousMessages = baseMessages ?? messages;
    const nextMessages = [...previousMessages, { role: "user" as const, content: trimmed }];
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

      const updatedMessages = [
        ...nextMessages,
        {
          role: "assistant" as const,
          content: payload.reply,
          source: payload.source,
          leadCaptured: payload.leadCaptured,
        },
      ];

      setMessages(updatedMessages);
      setStatus("idle");
      return updatedMessages;
    } catch (requestError) {
      const message = requestError instanceof Error ? requestError.message : "发送失败";
      setStatus("error");
      setError(message);
      return previousMessages;
    }
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await submitMessage(input);
  }

  async function runSelectedScenario() {
    if (!selectedScenario || status === "loading") {
      return;
    }

    let conversation = [...initialMessages];
    setMessages(conversation);
    setError("");
    setInput("");

    for (const prompt of selectedScenario.prompts) {
      conversation = await submitMessage(prompt, conversation);
    }
  }

  return (
    <section className="panel-white flex h-full flex-col overflow-hidden">
      <div className="border-b border-slate-200 px-6 py-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="eyebrow">在线咨询</p>
            <h2 className="text-2xl font-semibold text-slate-950">招生咨询工作台</h2>
          </div>
          <div className="status-pill bg-emerald-100 text-emerald-900">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            规则优先 / AI 可选 / 自动登记
          </div>
        </div>
      </div>

      <div className="border-b border-slate-200 bg-slate-50 px-6 py-5">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="eyebrow">快速体验</p>
              <h3 className="text-xl font-semibold text-slate-950">选择一个典型咨询场景立即试用</h3>
            </div>
            <button
              type="button"
              onClick={runSelectedScenario}
              disabled={status === "loading"}
              className="primary-button self-start disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status === "loading" ? "运行中..." : "运行当前场景"}
            </button>
          </div>

          <div className="grid gap-3 lg:grid-cols-3">
            {quickScenarios.map((scenario) => {
              const active = scenario.id === selectedScenario?.id;

              return (
                <button
                  key={scenario.id}
                  type="button"
                  onClick={() => setSelectedScenarioId(scenario.id)}
                  className={`rounded-3xl border p-4 text-left transition ${
                    active
                      ? "border-cyan-400 bg-cyan-50 shadow-[0_16px_40px_rgba(6,182,212,0.12)]"
                      : "border-slate-200 bg-white"
                  }`}
                >
                  <p className="text-sm font-semibold text-slate-950">{scenario.title}</p>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{scenario.summary}</p>
                  <p className="mt-3 text-xs text-slate-500">共 {scenario.prompts.length} 步输入</p>
                </button>
              );
            })}
          </div>

          {selectedScenario ? (
            <div className="rounded-3xl border border-slate-200 bg-white p-5">
              <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
                <div>
                  <p className="text-sm font-semibold text-slate-950">场景输入</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {selectedScenario.prompts.map((prompt) => (
                      <button
                        key={`${selectedScenario.id}-${prompt}`}
                        type="button"
                        onClick={() => setInput(prompt)}
                        className="soft-chip cursor-pointer border-slate-200 bg-slate-50 text-slate-700"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="rounded-3xl bg-slate-50 p-4">
                  <p className="text-sm font-semibold text-slate-950">场景说明</p>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{selectedScenario.outcome}</p>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </div>

      <div className="grid gap-0 lg:grid-cols-[1fr_0.74fr]">
        <div className="flex min-h-[640px] flex-col border-b border-slate-200 lg:border-b-0 lg:border-r">
          <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-6 py-4 text-sm text-slate-500">
            <span>可直接输入问题，也可先从典型场景开始快速体验。</span>
            <span>{messages.length - 1} 轮对话</span>
          </div>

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
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="soft-chip">
                      来源：{sourceLabelMap[message.source ?? "fallback"]}
                    </span>
                    {message.leadCaptured ? <span className="soft-chip">已登记线索</span> : null}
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
              placeholder="输入咨询内容，或直接输入 姓名 + 手机号 + 年级 + 意向科目"
            />

            <div className="flex flex-wrap gap-2">
              {promptExamples.map((example) => (
                <button
                  key={example}
                  type="button"
                  onClick={() => setInput(example)}
                  className="soft-chip cursor-pointer border-slate-200 bg-slate-50 text-slate-700"
                >
                  {example}
                </button>
              ))}
            </div>

            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <p className="text-sm text-slate-500">
                登记规则：手机号为必填项，姓名、年级和科目支持自动抽取。
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setMessages(initialMessages);
                    setError("");
                    setInput("");
                    setStatus("idle");
                  }}
                  className="secondary-button !min-h-[2.8rem] !border-slate-200 !bg-white !text-slate-900"
                >
                  重置对话
                </button>
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="primary-button disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === "loading" ? "发送中..." : "发送消息"}
                </button>
              </div>
            </div>
            {error ? <p className="text-sm text-rose-600">{error}</p> : null}
          </form>
        </div>

        <aside className="bg-slate-50 px-6 py-6">
          <div className="space-y-2">
            <p className="eyebrow">知识库示例</p>
            <h3 className="text-xl font-semibold text-slate-950">当前已启用问答</h3>
          </div>
          <div className="mt-5 space-y-4">
            {faqEntries.map((faq) => (
              <article key={faq.question} className="rounded-3xl border border-slate-200 bg-white p-4">
                <h4 className="text-sm font-semibold text-slate-950">{faq.question}</h4>
                <p className="mt-2 text-sm leading-7 text-slate-600">{faq.answer}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {faq.keywords.map((keyword) => (
                    <span key={keyword} className="soft-chip">
                      {keyword}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
