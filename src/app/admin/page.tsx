import Link from "next/link";

import {
  getAllFaqEntries,
  getAllLeads,
  getLaunchChecklist,
  isSupabaseConfigured,
} from "@/lib/data";
import { contentCollectionChecklist, demoProfile } from "@/lib/demo-profile";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const [faqEntries, leads] = await Promise.all([getAllFaqEntries(), getAllLeads()]);
  const launchChecklist = getLaunchChecklist();
  const supabaseReady = isSupabaseConfigured();

  const leadSummary = [
    { label: "总线索数", value: `${leads.length}`, description: "当前后台可见的完整线索池。" },
    {
      label: "待回访",
      value: `${leads.filter((lead) => lead.status === "待回访").length}`,
      description: "适合在演示时强调顾问跟进动作。",
    },
    {
      label: "已预约试听",
      value: `${leads.filter((lead) => lead.status === "已预约试听").length}`,
      description: "说明机器人已把咨询推进到下一步。",
    },
    {
      label: "启用 FAQ",
      value: `${faqEntries.filter((faq) => faq.active).length}`,
      description: "展示规则库可由运营自行维护。",
    },
  ];

  const demoBriefing = [
    "先在首页演示家长提问，强调高频问题规则优先。",
    "再输入手机号和年级，展示自动留资进入后台。",
    "最后到后台修改线索状态和 FAQ，让客户看到可运营性。",
  ];

  return (
    <main className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-6 py-10 md:px-10 lg:px-12">
      <section className="panel-white p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="section-heading">
            <p className="eyebrow">运营总览</p>
            <h1>把客户最关心的“能不能落地运营”讲清楚</h1>
          </div>
          <div className="flex max-w-2xl flex-col gap-3 md:items-end">
            <p className="text-sm leading-7 text-slate-600">
              {supabaseReady
                ? "当前后台优先读取 Supabase 数据，适合继续接入真实课程、FAQ 和线索。"
                : "当前仍可用 mock 数据完整演示流程，不会阻塞你做客户展示。"}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/admin/leads"
                className="primary-button !min-h-[2.75rem] !bg-slate-950 !text-white"
              >
                进入线索管理
              </Link>
              <Link
                href="/admin/faqs"
                className="secondary-button !min-h-[2.75rem] !border-slate-200 !bg-white !text-slate-900"
              >
                进入 FAQ 管理
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-4">
          {leadSummary.map((item) => (
            <article key={item.label} className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
              <p className="text-sm text-slate-500">{item.label}</p>
              <p className="mt-3 text-3xl font-semibold text-slate-950">{item.value}</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="panel-white p-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
          <div className="section-heading">
            <p className="eyebrow">演示声明</p>
            <h2>当前内容是虚拟机构资料，但流程和能力都是真实可用的</h2>
          </div>
          <div className="max-w-2xl text-sm leading-7 text-slate-600">
            当前演示机构为“{demoProfile.brandName}”，定位是“{demoProfile.positioning}”。
            这样做的目的，是让你在还没拿到客户资料之前，也能先把产品能力讲明白。
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1fr_1fr]">
        <div className="panel-dark p-6">
          <div className="section-heading-dark">
            <p className="eyebrow-dark">演示顺序</p>
            <h2>现场见客户时建议这样讲</h2>
          </div>
          <div className="mt-6 space-y-4">
            {demoBriefing.map((item, index) => (
              <article key={item} className="rounded-3xl border border-white/10 bg-white/5 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200">
                  Step {index + 1}
                </p>
                <p className="mt-2 text-sm leading-7 text-slate-200">{item}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="panel-white p-6">
          <div className="section-heading">
            <p className="eyebrow">下一步</p>
            <h2>从演示版走向试用版，还差这些业务资料</h2>
          </div>
          <div className="mt-6 grid gap-4">
            {launchChecklist.map((item) => (
              <article key={item.title} className="rounded-3xl border border-slate-200 p-5">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-base font-semibold text-slate-950">{item.title}</h3>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                    {item.owner}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-7 text-slate-600">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="panel-white p-6">
        <div className="section-heading">
          <p className="eyebrow">采集模板</p>
          <h2>以后拿到客户资料时，优先补这 6 项</h2>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {contentCollectionChecklist.map((item) => (
            <article key={item.title} className="rounded-3xl border border-slate-200 p-5">
              <h3 className="text-base font-semibold text-slate-950">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{item.description}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
