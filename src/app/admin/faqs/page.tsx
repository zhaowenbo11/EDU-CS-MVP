import Link from "next/link";

import { FaqBoard } from "@/components/faq-board";
import { getAllFaqEntries, isSupabaseConfigured } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function AdminFaqsPage() {
  const faqs = await getAllFaqEntries();
  const supabaseReady = isSupabaseConfigured();

  const stats = [
    { label: "FAQ 总数", value: `${faqs.length}` },
    { label: "启用中", value: `${faqs.filter((faq) => faq.active).length}` },
    { label: "已停用", value: `${faqs.filter((faq) => !faq.active).length}` },
  ];

  return (
    <main className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-6 py-10 md:px-10 lg:px-12">
      <section className="panel-white p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="section-heading">
            <p className="eyebrow">FAQ 管理</p>
            <h1>把机器人的固定口径放到后台维护</h1>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/admin" className="secondary-button !border-slate-200 !bg-white !text-slate-900">
              返回后台首页
            </Link>
            <div className="status-pill bg-slate-900 text-white">
              {supabaseReady ? "Supabase 已连接" : "当前是 mock 模式"}
            </div>
          </div>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {stats.map((stat) => (
            <article key={stat.label} className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
              <p className="text-sm text-slate-500">{stat.label}</p>
              <p className="mt-3 text-3xl font-semibold text-slate-950">{stat.value}</p>
            </article>
          ))}
        </div>
      </section>

      <FaqBoard initialFaqs={faqs} supabaseReady={supabaseReady} />
    </main>
  );
}
