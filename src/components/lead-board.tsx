"use client";

import { useMemo, useState, useTransition } from "react";

import type { Lead, LeadStatus } from "@/lib/types";

type LeadBoardProps = {
  initialLeads: Lead[];
  supabaseReady: boolean;
};

const statusOptions: LeadStatus[] = [
  "新线索",
  "待回访",
  "已联系",
  "已预约试听",
  "已成交",
  "无效线索",
];

export function LeadBoard({ initialLeads, supabaseReady }: LeadBoardProps) {
  const [leads, setLeads] = useState(initialLeads);
  const [selectedId, setSelectedId] = useState<string | null>(initialLeads[0]?.id ?? null);
  const [selectedStatus, setSelectedStatus] = useState<string>("全部状态");
  const [owner, setOwner] = useState(initialLeads[0]?.owner ?? "");
  const [status, setStatus] = useState<LeadStatus>(initialLeads[0]?.status as LeadStatus ?? "新线索");
  const [course, setCourse] = useState(initialLeads[0]?.course ?? "");
  const [note, setNote] = useState(initialLeads[0]?.note ?? "");
  const [feedback, setFeedback] = useState<string>("");
  const [isPending, startTransition] = useTransition();

  const filteredLeads = useMemo(() => {
    if (selectedStatus === "全部状态") {
      return leads;
    }

    return leads.filter((lead) => lead.status === selectedStatus);
  }, [leads, selectedStatus]);

  const selectedLead =
    leads.find((lead) => lead.id === selectedId) ?? filteredLeads[0] ?? null;

  function selectLead(lead: Lead) {
    setSelectedId(lead.id ?? null);
    setOwner(lead.owner ?? "");
    setStatus((lead.status as LeadStatus) ?? "新线索");
    setCourse(lead.course ?? "");
    setNote(lead.note ?? "");
    setFeedback("");
  }

  function applyStatusFilter(nextStatus: string) {
    setSelectedStatus(nextStatus);

    const nextLeads =
      nextStatus === "全部状态"
        ? leads
        : leads.filter((lead) => lead.status === nextStatus);

    if (nextLeads[0]) {
      selectLead(nextLeads[0]);
    } else {
      setSelectedId(null);
      setOwner("");
      setStatus("新线索");
      setCourse("");
      setNote("");
      setFeedback("");
    }
  }

  async function saveLead() {
    if (!selectedLead?.id) {
      return;
    }

    if (!supabaseReady) {
      setFeedback("当前仍在 mock 模式，未配置 Supabase 时不能保存修改。");
      return;
    }

    startTransition(() => {
      setFeedback("");

      void (async () => {
        const response = await fetch(`/api/leads/${selectedLead.id}`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            owner,
            status,
            course,
            note,
          }),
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
        selectLead(updatedLead);
        setFeedback("保存成功");
      })();
    });
  }

  return (
    <section className="grid gap-6 lg:grid-cols-[0.92fr_1.08fr]">
      <div className="panel-white p-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="section-heading">
            <p className="eyebrow">线索池</p>
            <h2>最新招生线索</h2>
          </div>
          <select
            value={selectedStatus}
            onChange={(event) => applyStatusFilter(event.target.value)}
            className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 outline-none"
          >
            <option value="全部状态">全部状态</option>
            {statusOptions.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-6 space-y-4">
          {filteredLeads.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-slate-300 p-6 text-sm text-slate-500">
              当前筛选条件下没有线索。
            </div>
          ) : null}

          {filteredLeads.map((lead) => {
            const isActive = lead.id === selectedLead?.id;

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

        {selectedLead ? (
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
                  value={owner}
                  onChange={(event) => setOwner(event.target.value)}
                  className="w-full rounded-2xl border border-white/10 bg-slate-950/30 px-4 py-3 text-white outline-none"
                  placeholder="例如：顾问 A"
                />
              </label>
              <label className="space-y-2 text-sm text-slate-200">
                <span>线索状态</span>
                <select
                  value={status}
                  onChange={(event) => setStatus(event.target.value as LeadStatus)}
                  className="w-full rounded-2xl border border-white/10 bg-slate-950/30 px-4 py-3 text-white outline-none"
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
                value={course}
                onChange={(event) => setCourse(event.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-slate-950/30 px-4 py-3 text-white outline-none"
                placeholder="例如：初中数学提分班"
              />
            </label>

            <label className="space-y-2 text-sm text-slate-200">
              <span>跟进备注</span>
              <textarea
                rows={6}
                value={note}
                onChange={(event) => setNote(event.target.value)}
                className="w-full rounded-3xl border border-white/10 bg-slate-950/30 px-4 py-3 text-white outline-none"
                placeholder="记录家长需求、试听时间、异议点、下次回访时间。"
              />
            </label>

            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <p className="text-sm text-slate-300">
                {supabaseReady
                  ? "当前保存会直接写入 Supabase leads 表。"
                  : "当前是 mock 模式，只能演示列表，无法保存修改。"}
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
