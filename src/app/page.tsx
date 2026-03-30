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
import { demoScripts } from "@/lib/demo-scripts";

export const dynamic = "force-dynamic";

const demoFlow = [
  {
    title: "1. 访客发起咨询",
    description: "先问课程、价格、试听和校区等高频问题，机器人优先按规则回复。",
  },
  {
    title: "2. 识别意向并留资",
    description: "访客留下姓名、手机号、年级和科目后，系统自动沉淀线索。",
  },
  {
    title: "3. 顾问后台跟进",
    description: "顾问在后台更新状态、记录备注，并持续维护 FAQ 规则库。",
  },
];

const valueCards = [
  {
    title: "先卖得动，再扩系统",
    description: "这版不是重平台，而是优先把招生咨询、留资和顾问接管跑成闭环。",
  },
  {
    title: "规则优先，AI 补充",
    description: "高频问题先走固定口径，复杂问题再交给 AI 或人工，风险更可控。",
  },
  {
    title: "适合现场演示",
    description: "首页、聊天、后台和 FAQ 管理都在同一个项目里，方便你给客户快速过流程。",
  },
];

const salesAngles = [
  {
    title: "客户要的不是炫技，而是接待效率",
    description: "先把试听、价格、校区、班额这些高频问题答稳，客户才会相信这东西能落地。",
  },
  {
    title: "客户要看到留资闭环",
    description: "不是只会聊天，而是聊完之后能自动沉淀线索，让顾问接得上。",
  },
  {
    title: "客户要看到风险边界",
    description: "敏感问题转人工，避免机器人在退费、合同、优惠上随意回答。",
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
            {demoProfile.brandName} · {demoProfile.demoLabel}
          </div>
          <div className="space-y-5">
            <h1 className="max-w-4xl text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              一套能直接拿去见客户的 Web 招生客服，而不是停留在概念里的原型。
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-slate-200">
              当前版本聚焦招生咨询、试听预约、自动留资和顾问跟进。你可以直接演示访客提问、
              线索沉淀、FAQ 维护和后台接管的完整闭环。
            </p>
            <p className="max-w-2xl text-sm leading-7 text-slate-300">
              当前品牌、校区、课程与 FAQ 均为虚拟演示内容，用于向客户展示产品能力，不代表真实机构数据。
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="#chat" className="primary-button">
              立即演示访客对话
            </Link>
            <Link href="/admin" className="secondary-button">
              打开运营后台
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
            <p className="text-sm uppercase tracking-[0.2em] text-amber-200">当前演示模式</p>
            <h2 className="text-2xl font-semibold text-white">你可以这样跟客户过一遍流程</h2>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/6 p-4 text-sm leading-7 text-slate-100">
            <p className="font-semibold text-white">
              数据来源：{supabaseReady ? "Supabase 已接入" : "本地 mock 演示数据"}
            </p>
            <p className="mt-2">
              {supabaseReady
                ? "当前页面会优先读取 Supabase 数据，适合继续替换成真实课程和 FAQ。"
                : "即使暂时没有数据库，也可以完整演示对话、留资识别和后台操作界面。"}
            </p>
            <p className="mt-2 text-amber-100">
              当前演示机构设定：{demoProfile.positioning}
            </p>
          </div>
          <div className="space-y-4">
            {demoFlow.map((item) => (
              <article key={item.title} className="rounded-3xl border border-white/10 bg-white/8 p-5">
                <h3 className="text-base font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-300">{item.description}</p>
              </article>
            ))}
          </div>
        </aside>
      </section>

      <section className="grid gap-5 md:grid-cols-3">
        {valueCards.map((card) => (
          <article key={card.title} className="panel-white p-6">
            <p className="eyebrow">演示重点</p>
            <h2 className="mt-3 text-xl font-semibold text-slate-950">{card.title}</h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">{card.description}</p>
          </article>
        ))}
      </section>

      <section className="panel-white p-6">
        <div className="section-heading">
          <p className="eyebrow">售前讲法</p>
          <h2>你跟客户讲这套系统时，建议始终围绕这 3 个价值点</h2>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {salesAngles.map((item) => (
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
            <p className="eyebrow-dark">五分钟演示</p>
            <h2>现场见客户，建议按这三个剧本顺着讲</h2>
          </div>
          <div className="mt-6 space-y-4">
            {demoScripts.map((script, index) => (
              <article key={script.id} className="rounded-3xl border border-white/10 bg-white/5 p-5">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200">
                    Script {index + 1}
                  </p>
                  <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300">
                    {script.prompts.length} 步提问
                  </span>
                </div>
                <h3 className="mt-3 text-lg font-semibold text-white">{script.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{script.pitch}</p>
                <p className="mt-3 text-sm leading-7 text-cyan-100">预期效果：{script.expectedOutcome}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="panel-white p-6">
          <div className="section-heading">
            <p className="eyebrow">演示话术</p>
            <h2>如果你怕现场卡壳，可以直接照着这三句讲</h2>
          </div>
          <div className="mt-6 space-y-4">
            {demoScripts.map((script) => (
              <article key={script.id} className="rounded-3xl border border-slate-200 p-5">
                <h3 className="text-base font-semibold text-slate-950">{script.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{script.talkTrack}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[0.78fr_1.22fr]">
        <div className="space-y-6">
          <div className="section-heading">
            <p className="eyebrow">课程示例</p>
            <h2>先用真实业务语言讲清楚你卖什么</h2>
          </div>
          <div className="grid gap-4">
            {courses.map((course) => (
              <article key={course.name} className="info-card">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-lg font-semibold text-slate-950">{course.name}</h3>
                  <span className="rounded-full bg-slate-900 px-3 py-1 text-xs font-medium text-white">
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
        <div id="chat">
          <ChatWorkspace faqEntries={faqEntries} />
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="panel-white p-6">
          <div className="section-heading">
            <p className="eyebrow">上线准备</p>
            <h2>这几个动作补齐后，就能从演示版继续往真实客户试用推进</h2>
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
            <p className="eyebrow-dark">人工接管规则</p>
            <h2>这些问题不让机器人自由发挥</h2>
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
          <p className="eyebrow">资料清单</p>
          <h2>没有真实业务内容时，先按这 6 项采集就够了</h2>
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
