"use client";

import { useDeferredValue, useMemo, useState, useTransition } from "react";

import type { FaqEntry } from "@/lib/types";

type FaqBoardProps = {
  initialFaqs: FaqEntry[];
  supabaseReady: boolean;
};

type DraftFaq = {
  id?: string;
  question: string;
  answer: string;
  keywordsText: string;
  active: boolean;
  displayOrder: number;
};

function toDraft(faq?: FaqEntry): DraftFaq {
  return {
    id: faq?.id,
    question: faq?.question ?? "",
    answer: faq?.answer ?? "",
    keywordsText: faq?.keywords.join(", ") ?? "",
    active: faq?.active ?? true,
    displayOrder: faq?.displayOrder ?? 0,
  };
}

export function FaqBoard({ initialFaqs, supabaseReady }: FaqBoardProps) {
  const [faqs, setFaqs] = useState(initialFaqs);
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "inactive">("all");
  const [searchTerm, setSearchTerm] = useState("");
  const deferredSearch = useDeferredValue(searchTerm.trim().toLowerCase());
  const [draft, setDraft] = useState<DraftFaq>(toDraft(initialFaqs[0]));
  const [selectedId, setSelectedId] = useState<string | null>(initialFaqs[0]?.id ?? null);
  const [feedback, setFeedback] = useState("");
  const [isPending, startTransition] = useTransition();

  const filteredFaqs = useMemo(() => {
    return faqs.filter((faq) => {
      const matchesStatus =
        statusFilter === "all" ||
        (statusFilter === "active" && faq.active) ||
        (statusFilter === "inactive" && !faq.active);
      const haystack = [faq.question, faq.answer, ...faq.keywords].join(" ").toLowerCase();
      const matchesSearch = !deferredSearch || haystack.includes(deferredSearch);

      return matchesStatus && matchesSearch;
    });
  }, [deferredSearch, faqs, statusFilter]);

  function selectFaq(faq: FaqEntry) {
    setSelectedId(faq.id ?? null);
    setDraft(toDraft(faq));
    setFeedback("");
  }

  function createNewFaq() {
    setSelectedId(null);
    setDraft({
      id: undefined,
      question: "",
      answer: "",
      keywordsText: "",
      active: true,
      displayOrder: faqs.length + 1,
    });
    setFeedback("");
  }

  function setDraftField<K extends keyof DraftFaq>(field: K, value: DraftFaq[K]) {
    setDraft((current) => ({
      ...current,
      [field]: value,
    }));
  }

  function parseKeywords(text: string) {
    return text
      .split(/[,\n，]/)
      .map((item) => item.trim())
      .filter(Boolean);
  }

  async function saveFaq() {
    if (!supabaseReady) {
      setFeedback("当前仍在 mock 模式，未配置 Supabase 时不能保存 FAQ。");
      return;
    }

    if (!draft.question.trim() || !draft.answer.trim()) {
      setFeedback("问题和答案不能为空。");
      return;
    }

    startTransition(() => {
      setFeedback("");

      void (async () => {
        try {
          const response = await fetch(draft.id ? `/api/faqs/${draft.id}` : "/api/faqs", {
            method: draft.id ? "PATCH" : "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              question: draft.question,
              answer: draft.answer,
              keywords: parseKeywords(draft.keywordsText),
              active: draft.active,
              displayOrder: draft.displayOrder,
            }),
          });

          const payload = (await response.json()) as {
            faq?: FaqEntry;
            error?: string;
          };

          if (!response.ok || !payload.faq) {
            setFeedback(payload.error || "保存失败，请稍后重试。");
            return;
          }

          const savedFaq = payload.faq;

          if (draft.id) {
            setFaqs((current) =>
              current
                .map((faq) => (faq.id === savedFaq.id ? savedFaq : faq))
                .sort((left, right) => (left.displayOrder ?? 0) - (right.displayOrder ?? 0)),
            );
          } else {
            setFaqs((current) =>
              [...current, savedFaq].sort(
                (left, right) => (left.displayOrder ?? 0) - (right.displayOrder ?? 0),
              ),
            );
          }

          selectFaq(savedFaq);
          setFeedback("FAQ 已保存。");
        } catch {
          setFeedback("保存失败，请检查网络或接口状态。");
        }
      })();
    });
  }

  return (
    <section className="grid gap-6 lg:grid-cols-[0.92fr_1.08fr]">
      <div className="panel-white p-6">
        <div className="flex flex-col gap-4">
          <div className="section-heading">
            <p className="eyebrow">FAQ 列表</p>
            <h2>筛选并维护机器人优先命中的问答</h2>
          </div>

          <div className="grid gap-3 md:grid-cols-[1fr_12rem_auto]">
            <input
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              className="filter-input"
              placeholder="搜索问题、答案或关键词"
            />
            <select
              value={statusFilter}
              onChange={(event) =>
                setStatusFilter(event.target.value as "all" | "active" | "inactive")
              }
              className="filter-input"
            >
              <option value="all">全部</option>
              <option value="active">仅启用</option>
              <option value="inactive">仅停用</option>
            </select>
            <button type="button" onClick={createNewFaq} className="primary-button">
              新建 FAQ
            </button>
          </div>

          <div className="text-sm text-slate-500">当前筛选结果 {filteredFaqs.length} 条。</div>
        </div>

        <div className="mt-6 space-y-4">
          {filteredFaqs.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-slate-300 p-6 text-sm text-slate-500">
              当前筛选条件下没有 FAQ。
            </div>
          ) : null}

          {filteredFaqs.map((faq) => {
            const active = faq.id === selectedId;

            return (
              <button
                key={faq.id ?? faq.question}
                type="button"
                onClick={() => selectFaq(faq)}
                className={`w-full rounded-3xl border p-5 text-left transition ${
                  active
                    ? "border-cyan-400 bg-cyan-50 shadow-[0_20px_50px_rgba(6,182,212,0.12)]"
                    : "border-slate-200 bg-white"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-base font-semibold text-slate-950">{faq.question}</h3>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      faq.active
                        ? "bg-emerald-100 text-emerald-900"
                        : "bg-slate-200 text-slate-700"
                    }`}
                  >
                    {faq.active ? "启用中" : "已停用"}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-7 text-slate-600">{faq.answer}</p>
                <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-500">
                  {faq.keywords.map((keyword) => (
                    <span key={keyword} className="soft-chip">
                      {keyword}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="panel-dark p-6">
        <div className="section-heading-dark">
          <p className="eyebrow-dark">FAQ 编辑</p>
          <h2>问题、答案、关键词和启停状态</h2>
        </div>

        <div className="mt-6 space-y-5">
          <label className="space-y-2 text-sm text-slate-200">
            <span>问题</span>
            <input
              value={draft.question}
              onChange={(event) => setDraftField("question", event.target.value)}
              className="dark-input"
              placeholder="例如：试听课怎么安排？"
            />
          </label>

          <label className="space-y-2 text-sm text-slate-200">
            <span>答案</span>
            <textarea
              rows={8}
              value={draft.answer}
              onChange={(event) => setDraftField("answer", event.target.value)}
              className="dark-textarea"
              placeholder="填写标准回复内容。"
            />
          </label>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-2 text-sm text-slate-200">
              <span>关键词</span>
              <input
                value={draft.keywordsText}
                onChange={(event) => setDraftField("keywordsText", event.target.value)}
                className="dark-input"
                placeholder="试听, 体验课, 预约"
              />
            </label>

            <label className="space-y-2 text-sm text-slate-200">
              <span>显示顺序</span>
              <input
                type="number"
                value={draft.displayOrder}
                onChange={(event) => setDraftField("displayOrder", Number(event.target.value))}
                className="dark-input"
              />
            </label>
          </div>

          <label className="flex items-center gap-3 text-sm text-slate-200">
            <input
              type="checkbox"
              checked={draft.active}
              onChange={(event) => setDraftField("active", event.target.checked)}
              className="h-4 w-4 rounded border-white/10"
            />
            启用这条 FAQ
          </label>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-4 text-sm leading-7 text-slate-300">
            关键词是机器人命中规则问答的重要入口。像“试听”“体验课”“价格”“地址”这类高频词，适合优先用 FAQ 固定口径处理。
          </div>

          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <p className="text-sm text-slate-300">
              {supabaseReady
                ? "当前保存会直接写入 Supabase faq_entries 表。"
                : "当前是 mock 模式，只能演示界面，无法持久保存。"}
            </p>
            <button
              type="button"
              onClick={saveFaq}
              disabled={isPending}
              className="primary-button disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isPending ? "保存中..." : "保存 FAQ"}
            </button>
          </div>

          {feedback ? <p className="text-sm text-cyan-200">{feedback}</p> : null}
        </div>
      </div>
    </section>
  );
}
