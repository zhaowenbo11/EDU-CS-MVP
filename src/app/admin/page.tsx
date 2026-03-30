import Link from "next/link";

import {
  getFaqEntries,
  getLaunchChecklist,
  getRecentLeads,
  getStaticStageMetrics,
  isSupabaseConfigured,
} from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const [faqEntries, recentLeads, stageMetrics] = await Promise.all([
    getFaqEntries(),
    getRecentLeads(),
    Promise.resolve(getStaticStageMetrics()),
  ]);
  const launchChecklist = getLaunchChecklist();
  const supabaseReady = isSupabaseConfigured();

  return (
    <main className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-6 py-10 md:px-10 lg:px-12">
      <section className="panel-white p-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="section-heading">
            <p className="eyebrow">运营总览</p>
            <h1>单人公司也能讲得清楚的数据闭环</h1>
          </div>
          <div className="flex max-w-2xl flex-col gap-3 md:items-end">
            <p className="text-sm leading-7 text-slate-600">
              {supabaseReady
                ? "当前后台已经优先读取 Supabase 数据，适合继续接入真实课程、FAQ 和线索。"
                : "当前后台仍会在未配置 Supabase 时自动回退到本地 mock，不会阻塞开发和演示。"}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/admin/leads"
                className="primary-button !min-h-[2.75rem] !bg-slate-950 !text-white"
              >
                进入线索管理页
              </Link>
              <Link
                href="/admin/faqs"
                className="secondary-button !min-h-[2.75rem] !border-slate-200 !bg-white !text-slate-900"
              >
                进入 FAQ 管理页
              </Link>
            </div>
          </div>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {stageMetrics.map((item) => (
            <article key={item.label} className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
              <p className="text-sm text-slate-500">{item.label}</p>
              <p className="mt-3 text-3xl font-semibold text-slate-950">{item.value}</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1fr_1fr]">
        <div className="panel-white p-6">
          <div className="section-heading">
            <p className="eyebrow">最新线索</p>
            <h2>演示留资看板</h2>
          </div>
          <div className="mt-6 space-y-4">
            {recentLeads.map((lead) => (
              <article key={`${lead.name}-${lead.phone}`} className="rounded-3xl border border-slate-200 p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-950">{lead.name}</h3>
                    <p className="text-sm text-slate-500">{lead.phone}</p>
                  </div>
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-900">
                    {lead.status}
                  </span>
                </div>
                <div className="mt-4 grid gap-2 text-sm text-slate-600 sm:grid-cols-2">
                  <p>课程：{lead.course ?? "待确认"}</p>
                  <p>年级：{lead.grade ?? "待确认"}</p>
                  <p>来源：{lead.channel}</p>
                  <p>跟进人：{lead.owner ?? "未分配"}</p>
                  <p>科目：{lead.subject ?? "待确认"}</p>
                  <p>
                    录入时间：
                    {lead.createdAt
                      ? new Date(lead.createdAt).toLocaleString("zh-CN")
                      : "演示数据"}
                  </p>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link href="/admin/leads" className="text-sm font-medium text-cyan-700">
              查看全部线索并编辑跟进信息
            </Link>
          </div>
        </div>

        <div className="panel-dark p-6">
          <div className="section-heading-dark">
            <p className="eyebrow-dark">FAQ 配置</p>
            <h2>当前已经启用的问答入口</h2>
          </div>
          <div className="mt-6 space-y-4">
            {faqEntries.map((faq) => (
              <article key={faq.question} className="rounded-3xl border border-white/10 bg-white/5 p-5">
                <h3 className="text-base font-semibold text-white">{faq.question}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{faq.answer}</p>
                <div className="mt-4 flex flex-wrap gap-2 text-xs text-cyan-100">
                  {faq.keywords.map((keyword) => (
                    <span
                      key={keyword}
                      className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1"
                    >
                      {keyword}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="mt-6">
            <Link href="/admin/faqs" className="text-sm font-medium text-cyan-200">
              进入 FAQ 管理页，新增、编辑、启停问答
            </Link>
          </div>
        </div>
      </section>

      <section className="panel-white p-6">
        <div className="section-heading">
          <p className="eyebrow">下一步开发</p>
          <h2>把演示版推进到客户可试用版</h2>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {launchChecklist.map((item) => (
            <article key={item.title} className="rounded-3xl border border-slate-200 p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                {item.owner}
              </p>
              <h3 className="mt-2 text-base font-semibold text-slate-950">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{item.description}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
