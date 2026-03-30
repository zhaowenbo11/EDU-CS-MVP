import Link from "next/link";

import { ChatWorkspace } from "@/components/chat-workspace";
import {
  getCourses,
  getFaqEntries,
  getHandoffTriggers,
  getLaunchChecklist,
  getStaticStageMetrics,
} from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [courses, faqEntries, metrics] = await Promise.all([
    getCourses(),
    getFaqEntries(),
    Promise.resolve(getStaticStageMetrics()),
  ]);
  const handoffTriggers = getHandoffTriggers();
  const launchChecklist = getLaunchChecklist();

  return (
    <main className="mx-auto flex w-full max-w-7xl flex-col gap-16 px-6 py-10 md:px-10 lg:px-12">
      <section className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-8">
          <div className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-slate-200 shadow-[0_10px_30px_rgba(15,23,42,0.2)] backdrop-blur">
            教培自动回复客服 MVP
          </div>
          <div className="space-y-5">
            <h1 className="max-w-4xl text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              先交付一个能拿去见客户的 Web 客服，而不是做一套过度设计的 SaaS。
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-slate-300">
              这个版本围绕招生咨询、试听预约、留资收集和人工接管展开。规则优先，AI
              兜底可选，足够你做内部演示、客户试用和首单验证。
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="#chat" className="primary-button">
              体验访客端
            </Link>
            <Link href="/admin" className="secondary-button">
              查看运营后台
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {metrics.map((item) => (
              <article key={item.label} className="metric-card">
                <p className="text-sm text-slate-300">{item.label}</p>
                <p className="mt-3 text-3xl font-semibold text-white">
                  {item.value}
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
        <aside className="glass-panel flex flex-col gap-5 p-6">
          <div className="space-y-2">
            <p className="text-sm uppercase tracking-[0.2em] text-cyan-300">
              MVP 范围
            </p>
            <h2 className="text-2xl font-semibold text-white">
              第一阶段只做四件事
            </h2>
          </div>
          <ul className="space-y-3 text-sm leading-7 text-slate-300">
            <li>1. 规则问答覆盖课程、价格、试听、校区、退费流程。</li>
            <li>2. 支持自动识别手机号并完成留资确认。</li>
            <li>3. 预留 OpenAI 响应接口，环境变量一配即可切到 AI 补答。</li>
            <li>4. 提供一个轻后台，方便你给客户演示数据闭环。</li>
          </ul>
          <div className="rounded-3xl border border-cyan-400/20 bg-cyan-400/10 p-4 text-sm leading-7 text-cyan-50">
            适合单人创业阶段：先拿一个客户，先跑通一个渠道，先把“能否产生线索”
            验证出来。
          </div>
        </aside>
      </section>

      <section className="grid gap-6 lg:grid-cols-[0.78fr_1.22fr]">
        <div className="space-y-6">
          <div className="section-heading">
            <p className="eyebrow">功能切面</p>
            <h2>这版 MVP 已经覆盖可售卖的关键场景</h2>
          </div>
          <div className="grid gap-4">
            {courses.map((course) => (
              <article key={course.name} className="info-card">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-lg font-semibold text-slate-950">
                    {course.name}
                  </h3>
                  <span className="rounded-full bg-slate-900 px-3 py-1 text-xs font-medium text-white">
                    {course.audience}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {course.summary}
                </p>
                <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-500">
                  <span className="rounded-full bg-slate-100 px-3 py-1">
                    {course.schedule}
                  </span>
                  <span className="rounded-full bg-slate-100 px-3 py-1">
                    {course.price}
                  </span>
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
            <h2>你接下来只需要补真实业务资料</h2>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {launchChecklist.map((item) => (
              <article key={item.title} className="rounded-3xl border border-slate-200 p-5">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-base font-semibold text-slate-950">
                    {item.title}
                  </h3>
                  <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-900">
                    {item.owner}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
        <div className="panel-dark p-6">
          <div className="section-heading-dark">
            <p className="eyebrow-dark">人工兜底</p>
            <h2>这些问题不让 AI 自作主张</h2>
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
    </main>
  );
}
