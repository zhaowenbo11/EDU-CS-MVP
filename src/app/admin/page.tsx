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
      description: "待由顾问进一步确认和跟进的线索数量。",
    },
    {
      label: "已预约试听",
      value: `${leads.filter((lead) => lead.status === "已预约试听").length}`,
      description: "已推进到试听环节的线索数量。",
    },
    {
      label: "启用 FAQ",
      value: `${faqEntries.filter((faq) => faq.active).length}`,
      description: "当前已生效的规则问答数量。",
    },
  ];

  const operationPanels = [
    {
      title: "线索管理",
      description: "查看访客登记结果，更新状态、分配顾问并记录跟进备注。",
    },
    {
      title: "FAQ 维护",
      description: "统一管理常见问题口径，持续提升高频咨询的命中率和稳定性。",
    },
    {
      title: "数据配置",
      description: "支持从本地示例数据切换到 Supabase，承接真实课程与线索数据。",
    },
  ];

  return (
    <main className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-6 py-10 md:px-10 lg:px-12">
      <section className="panel-white p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="section-heading">
            <p className="eyebrow">运营总览</p>
            <h1>围绕线索沉淀、问答维护和顾问接管构建运营后台</h1>
          </div>
          <div className="flex max-w-2xl flex-col gap-3 md:items-end">
            <p className="text-sm leading-7 text-slate-600">
              {supabaseReady
                ? "当前后台优先读取 Supabase 数据，可用于承接真实课程、FAQ 和线索。"
                : "当前后台使用本地示例数据，可完整体验线索和 FAQ 管理流程。"}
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
            <p className="eyebrow">模板说明</p>
            <h2>当前系统基于标准行业模板配置，可继续扩展为客户专属版本</h2>
          </div>
          <div className="max-w-2xl text-sm leading-7 text-slate-600">
            当前默认品牌为“{demoProfile.brandName}”，适用场景为“{demoProfile.positioning}”。
            该模板可作为方案展示、试用部署和后续客户化交付的基础版本。
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1fr_1fr]">
        <div className="panel-dark p-6">
          <div className="section-heading-dark">
            <p className="eyebrow-dark">后台模块</p>
            <h2>提供线索、问答与配置三类核心运营能力</h2>
          </div>
          <div className="mt-6 space-y-4">
            {operationPanels.map((item) => (
              <article key={item.title} className="rounded-3xl border border-white/10 bg-white/5 p-5">
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{item.description}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="panel-white p-6">
          <div className="section-heading">
            <p className="eyebrow">交付准备</p>
            <h2>完成以下配置后，可继续推进到客户化试用版本</h2>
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
          <p className="eyebrow">客户化配置</p>
          <h2>建议优先补齐以下业务资料</h2>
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
