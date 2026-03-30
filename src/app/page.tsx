import Link from "next/link";

import { ChatWorkspace } from "@/components/chat-workspace";
import {
  getCourses,
  getFaqEntries,
  getHandoffTriggers,
  getLaunchChecklist,
  getStaticStageMetrics,
  isSupabaseConfigured,
} from "@/lib/data";
import { contentCollectionChecklist, demoProfile } from "@/lib/demo-profile";
import { quickScenarios } from "@/lib/demo-scripts";

export const dynamic = "force-dynamic";

const serviceFlow = [
  {
    title: "1. 在线咨询接待",
    description: "访客通过网页咨询课程、价格、试听和校区等常见问题，系统优先走规则回复。",
  },
  {
    title: "2. 自动识别线索",
    description: "当访客留下姓名、手机号、年级和科目后，系统自动登记线索并进入后台。",
  },
  {
    title: "3. 顾问继续跟进",
    description: "顾问在后台更新状态、记录备注，并持续维护 FAQ 和业务口径。",
  },
];

const productValues = [
  {
    title: "高频问题标准化",
    description: "将试听、价格、校区、班额等高频咨询沉淀为稳定口径，提升接待一致性。",
  },
  {
    title: "咨询到线索闭环",
    description: "系统不仅负责回复，还负责把有意向的访客转成可跟进的业务线索。",
  },
  {
    title: "运营后台可维护",
    description: "FAQ 和线索状态均可在后台调整，便于业务团队持续优化接待效果。",
  },
];

const productCapabilities = [
  {
    title: "规则优先",
    description: "适合处理高频、明确、可标准化的问题场景。",
  },
  {
    title: "AI 补充",
    description: "在配置 OpenAI 后，可对未命中的问题提供补充回复能力。",
  },
  {
    title: "人工分流",
    description: "退费、合同、发票和议价等敏感问题可明确转人工处理。",
  },
];

export default async function Home() {
  const [courses, faqEntries, metrics] = await Promise.all([
    getCourses(),
    getFaqEntries(),
    Promise.resolve(getStaticStageMetrics()),
  ]);
  const handoffTriggers = getHandoffTriggers();
  const launchChecklist = getLaunchChecklist();
  const supabaseReady = isSupabaseConfigured();

  return (
    <main className="mx-auto flex w-full max-w-7xl flex-col gap-16 px-6 py-10 md:px-10 lg:px-12">
      <section className="grid gap-8 lg:grid-cols-[1.18fr_0.82fr]">
        <div className="space-y-8">
          <div className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-slate-100 shadow-[0_10px_30px_rgba(15,23,42,0.2)] backdrop-blur">
            {demoProfile.brandName} · {demoProfile.profileLabel}
          </div>
          <div className="space-y-5">
            <h1 className="max-w-4xl text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              面向教培机构的在线招生客服系统，覆盖咨询接待、线索登记与后台跟进。
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-slate-200">
              当前版本聚焦课程咨询、试听预约、自动登记和顾问接管，适合用于业务验证、
              方案展示与后续交付落地。
            </p>
            <p className="max-w-2xl text-sm leading-7 text-slate-300">
              当前品牌、课程和 FAQ 为标准行业模板，可作为系统能力展示与后续客户化配置的基础版本。
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="#chat" className="primary-button">
              进入在线咨询
            </Link>
            <Link href="/admin" className="secondary-button">
              查看运营后台
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {metrics.map((item) => (
              <article key={item.label} className="metric-card">
                <p className="text-sm text-slate-300">{item.label}</p>
                <p className="mt-3 text-3xl font-semibold text-white">{item.value}</p>
                <p className="mt-2 text-sm leading-6 text-slate-400">{item.description}</p>
              </article>
            ))}
          </div>
        </div>

        <aside className="glass-panel flex flex-col gap-6 p-6">
          <div className="space-y-2">
            <p className="text-sm uppercase tracking-[0.2em] text-amber-200">系统概览</p>
            <h2 className="text-2xl font-semibold text-white">标准行业模板，支持后续按客户业务配置</h2>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/6 p-4 text-sm leading-7 text-slate-100">
            <p className="font-semibold text-white">
              数据来源：{supabaseReady ? "Supabase 已接入" : "本地示例数据"}
            </p>
            <p className="mt-2">
              {supabaseReady
                ? "当前页面优先读取数据库数据，适合继续接入真实课程、FAQ 和线索。"
                : "当前版本基于标准模板数据运行，可完整体验咨询、登记与后台管理流程。"}
            </p>
            <p className="mt-2 text-amber-100">适用场景：{demoProfile.positioning}</p>
          </div>
          <div className="space-y-4">
            {serviceFlow.map((item) => (
              <article key={item.title} className="rounded-3xl border border-white/10 bg-white/8 p-5">
                <h3 className="text-base font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-300">{item.description}</p>
              </article>
            ))}
          </div>
        </aside>
      </section>

      <section className="grid gap-5 md:grid-cols-3">
        {productValues.map((card) => (
          <article key={card.title} className="panel-white p-6">
            <p className="eyebrow">核心价值</p>
            <h2 className="mt-3 text-xl font-semibold text-slate-950">{card.title}</h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">{card.description}</p>
          </article>
        ))}
      </section>

      <section className="panel-white p-6">
        <div className="section-heading">
          <p className="eyebrow">产品能力</p>
          <h2>围绕接待效率、线索沉淀与风险边界构建</h2>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {productCapabilities.map((item) => (
            <article key={item.title} className="rounded-3xl border border-slate-200 p-5">
              <h3 className="text-lg font-semibold text-slate-950">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.08fr_0.92fr]">
        <div className="panel-dark p-6">
          <div className="section-heading-dark">
            <p className="eyebrow-dark">场景体验</p>
            <h2>内置三类典型咨询场景，便于快速试用系统能力</h2>
          </div>
          <div className="mt-6 space-y-4">
            {quickScenarios.map((scenario) => (
              <article key={scenario.id} className="rounded-3xl border border-white/10 bg-white/5 p-5">
                <h3 className="text-lg font-semibold text-white">{scenario.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{scenario.summary}</p>
                <p className="mt-3 text-sm leading-7 text-cyan-100">效果说明：{scenario.outcome}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="panel-white p-6">
          <div className="section-heading">
            <p className="eyebrow">课程配置</p>
            <h2>课程信息采用结构化字段管理，便于后续替换为真实内容</h2>
          </div>
          <div className="mt-6 space-y-4">
            {courses.map((course) => (
              <article key={course.name} className="rounded-3xl border border-slate-200 p-5">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-base font-semibold text-slate-950">{course.name}</h3>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-700">
                    {course.audience}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-7 text-slate-600">{course.summary}</p>
                <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-500">
                  <span className="rounded-full bg-slate-100 px-3 py-1">{course.schedule}</span>
                  <span className="rounded-full bg-slate-100 px-3 py-1">{course.price}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[0.78fr_1.22fr]">
        <div className="space-y-6">
          <div className="section-heading">
            <p className="eyebrow">咨询入口</p>
            <h2>支持直接输入问题，也支持通过典型场景快速体验</h2>
          </div>
          <div className="panel-white p-6">
            <p className="text-sm leading-7 text-slate-600">
              系统支持常见问题标准回复、自动识别联系方式并登记线索，以及对敏感问题进行人工分流。
            </p>
            <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-500">
              {faqEntries.slice(0, 6).map((faq) => (
                <span key={faq.question} className="rounded-full bg-slate-100 px-3 py-1">
                  {faq.question}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div id="chat">
          <ChatWorkspace faqEntries={faqEntries} />
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="panel-white p-6">
          <div className="section-heading">
            <p className="eyebrow">上线准备</p>
            <h2>引入真实业务资料后，可继续推进为正式试用版本</h2>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {launchChecklist.map((item) => (
              <article key={item.title} className="rounded-3xl border border-slate-200 p-5">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-base font-semibold text-slate-950">{item.title}</h3>
                  <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-900">
                    {item.owner}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-7 text-slate-600">{item.description}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="panel-dark p-6">
          <div className="section-heading-dark">
            <p className="eyebrow-dark">人工分流规则</p>
            <h2>以下场景建议直接转由人工顾问处理</h2>
          </div>
          <ul className="mt-6 space-y-3">
            {handoffTriggers.map((trigger) => (
              <li
                key={trigger}
                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm leading-7 text-slate-200"
              >
                {trigger}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="panel-white p-6">
        <div className="section-heading">
          <p className="eyebrow">资料准备</p>
          <h2>如需完成客户化交付，建议优先补齐以下配置项</h2>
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
