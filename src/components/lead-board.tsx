"use client";

import { useDeferredValue, useMemo, useState, useTransition } from "react";

import type { Lead, LeadStatus } from "@/lib/types";

type LeadBoardProps = {
  initialLeads: Lead[];
  supabaseReady: boolean;
};

type LeadDraft = {
  owner: string;
  status: LeadStatus;
  course: string;
  note: string;
};

const statusOptions: LeadStatus[] = [
  "新线索",
  "待回访",
  "已联系",
  "已预约试听",
  "已成交",
  "无效线索",
];

function createDraft(lead: Lead): LeadDraft {
  return {
    owner: lead.owner ?? "",
    status: lead.status,
    course: lead.course ?? "",
    note: lead.note ?? "",
  };
}

export function LeadBoard({ initialLeads, supabaseReady }: LeadBoardProps) {
  const [leads, setLeads] = useState(initialLeads);
  const [selectedId, setSelectedId] = useState<string | null>(initialLeads[0]?.id ?? null);
  const [statusFilter, setStatusFilter] = useState<string>("全部状态");
  const [searchTerm, setSearchTerm] = useState("");
  const [drafts, setDrafts] = useState<Record<string, LeadDraft>>({});
  const deferredSearch = useDeferredValue(searchTerm.trim().toLowerCase());
  const [feedback, setFeedback] = useState("");
  const [isPending, startTransition] = useTransition();

  const filteredLeads = useMemo(() => {
    return leads.filter((lead) => {
      const matchesStatus = statusFilter === "全部状态" || lead.status === statusFilter;
      const haystack = [
        lead.name,
        lead.phone,
        lead.grade ?? "",
        lead.subject ?? "",
        lead.course ?? "",
        lead.owner ?? "",
        lead.channel,
        lead.note ?? "",
      ]
        .join(" ")
        .toLowerCase();
      const matchesSearch = !deferredSearch || haystack.includes(deferredSearch);

      return matchesStatus && matchesSearch;
    });
  }, [deferredSearch, leads, statusFilter]);

  const selectedLead =
    filteredLeads.find((lead) => lead.id === selectedId) ??
    filteredLeads[0] ??
    null;

  const selectedLeadId = selectedLead?.id ?? null;
  const draft =
    selectedLead && selectedLeadId
      ? drafts[selectedLeadId] ?? createDraft(selectedLead)
      : null;

  function selectLead(lead: Lead) {
    setSelectedId(lead.id ?? null);
    setFeedback("");
  }

  function updateDraft(field: keyof LeadDraft, value: string) {
    if (!selectedLeadId || !draft) {
      return;
    }

    setDrafts((current) => ({
      ...current,
      [selectedLeadId]: {
        ...draft,
        [field]: value,
      },
    }));
  }

  async function saveLead() {
    if (!selectedLeadId || !selectedLead || !draft) {
      return;
    }

    if (!supabaseReady) {
      setFeedback("当前仍在 mock 模式，未配置 Supabase 时不能保存修改。");
      return;
    }

    startTransition(() => {
      setFeedback("");

      void (async () => {
        try {
          const response = await fetch(`/api/leads/${selectedLeadId}`, {
            method: "PATCH",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(draft),
          });

          const payload = (await response.json()) as {
            lead?: Lead;
            error?: string;
          };

          if (!response.ok || !payload.lead) {
            setFeedback(payload.error || "保存失败，请稍后重试。");
            return;
          }

          const updatedLead = payload.lead;
          setLeads((current) =>
            current.map((lead) => (lead.id === updatedLead.id ? updatedLead : lead)),
          );
          setDrafts((current) => ({
            ...current,
            [selectedLeadId]: createDraft(updatedLead),
          }));
          setSelectedId(updatedLead.id ?? null);
          setFeedback("线索已保存。");
        } catch {
          setFeedback("保存失败，请检查网络或接口状态。");
        }
      })();
    });
  }

  return (
    <section className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
      <div className="panel-white p-6">
        <div className="flex flex-col gap-4">
          <div className="section-heading">
            <p className="eyebrow">线索池</p>
            <h2>搜索、筛选并选择要跟进的家长</h2>
          </div>

          <div className="grid gap-3 md:grid-cols-[1fr_12rem]">
            <input
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              className="filter-input"
              placeholder="搜索姓名、手机号、科目、来源或备注"
            />
            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className="filter-input"
            >
              <option value="全部状态">全部状态</option>
              {statusOptions.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="text-sm text-slate-500">
            当前筛选结果 {filteredLeads.length} 条，共 {leads.length} 条线索。
          </div>
        </div>

        <div className="mt-6 space-y-4">
          {filteredLeads.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-slate-300 p-6 text-sm text-slate-500">
              当前筛选条件下没有线索。
            </div>
          ) : null}

          {filteredLeads.map((lead) => {
            const isActive = lead.id === selectedLeadId;

            return (
              <button
                key={lead.id ?? `${lead.name}-${lead.phone}`}
                type="button"
                onClick={() => selectLead(lead)}
                className={`w-full rounded-3xl border p-5 text-left transition ${
                  isActive
                    ? "border-cyan-400 bg-cyan-50 shadow-[0_20px_50px_rgba(6,182,212,0.12)]"
                    : "border-slate-200 bg-white"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-base font-semibold text-slate-950">{lead.name}</h3>
                    <p className="mt-1 text-sm text-slate-500">{lead.phone}</p>
                  </div>
                  <span className="rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white">
                    {lead.status}
                  </span>
                </div>
                <div className="mt-4 grid gap-2 text-sm text-slate-600 sm:grid-cols-2">
                  <p>科目：{lead.subject ?? "待确认"}</p>
                  <p>课程：{lead.course ?? "待确认"}</p>
                  <p>顾问：{lead.owner ?? "未分配"}</p>
                  <p>
                    时间：
                    {lead.createdAt
                      ? new Date(lead.createdAt).toLocaleString("zh-CN")
                      : "演示数据"}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="panel-dark p-6">
        <div className="section-heading-dark">
          <p className="eyebrow-dark">跟进详情</p>
          <h2>更新状态、顾问和备注</h2>
        </div>

        {selectedLead && draft ? (
          <div className="mt-6 space-y-5">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <div className="grid gap-3 text-sm text-slate-200 sm:grid-cols-2">
                <p>姓名：{selectedLead.name}</p>
                <p>电话：{selectedLead.phone}</p>
                <p>年级：{selectedLead.grade ?? "待确认"}</p>
                <p>来源：{selectedLead.channel}</p>
                <p>科目：{selectedLead.subject ?? "待确认"}</p>
                <p>
                  录入时间：
                  {selectedLead.createdAt
                    ? new Date(selectedLead.createdAt).toLocaleString("zh-CN")
                    : "演示数据"}
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="space-y-2 text-sm text-slate-200">
                <span>跟进顾问</span>
                <input
                  value={draft.owner}
                  onChange={(event) => updateDraft("owner", event.target.value)}
                  className="dark-input"
                  placeholder="例如：顾问 A"
                />
              </label>
              <label className="space-y-2 text-sm text-slate-200">
                <span>线索状态</span>
                <select
                  value={draft.status}
                  onChange={(event) => updateDraft("status", event.target.value)}
                  className="dark-input"
                >
                  {statusOptions.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="space-y-2 text-sm text-slate-200">
              <span>意向课程</span>
              <input
                value={draft.course}
                onChange={(event) => updateDraft("course", event.target.value)}
                className="dark-input"
                placeholder="例如：初中数学提分班"
              />
            </label>

            <label className="space-y-2 text-sm text-slate-200">
              <span>跟进备注</span>
              <textarea
                rows={6}
                value={draft.note}
                onChange={(event) => updateDraft("note", event.target.value)}
                className="dark-textarea"
                placeholder="记录家长诉求、试听安排、异议点和下次回访时间。"
              />
            </label>

            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <p className="text-sm text-slate-300">
                {supabaseReady
                  ? "当前保存会直接写入 Supabase leads 表。"
                  : "当前是 mock 模式，只能演示界面，无法持久保存。"}
              </p>
              <button
                type="button"
                onClick={saveLead}
                disabled={isPending}
                className="primary-button disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isPending ? "保存中..." : "保存线索"}
              </button>
            </div>

            {feedback ? <p className="text-sm text-cyan-200">{feedback}</p> : null}
          </div>
        ) : (
          <div className="mt-6 rounded-3xl border border-dashed border-white/20 p-6 text-sm text-slate-300">
            当前没有可编辑的线索。
          </div>
        )}
      </div>
    </section>
  );
}
