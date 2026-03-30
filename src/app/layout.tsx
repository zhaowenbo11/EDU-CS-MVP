import type { Metadata } from "next";
import Link from "next/link";

import { demoProfile } from "@/lib/demo-profile";

import "./globals.css";

export const metadata: Metadata = {
  title: `${demoProfile.brandName} | Edu CS MVP`,
  description: "面向教培机构的在线招生客服系统，支持规则问答、自动登记和后台跟进。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="h-full antialiased">
      <body className="min-h-full bg-[radial-gradient(circle_at_top,#214f9d_0%,#0f2747_38%,#07111f_100%)] text-slate-950">
        <div className="min-h-screen">
          <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6 md:px-10 lg:px-12">
            <Link href="/" className="flex items-center gap-3 text-white">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-300 text-sm font-semibold text-slate-950 shadow-[0_10px_30px_rgba(251,191,36,0.28)]">
                EDU
              </span>
              <span className="text-sm font-semibold tracking-[0.24em] uppercase text-slate-100">
                {demoProfile.brandName}
              </span>
            </Link>
            <nav className="flex items-center gap-3">
              <Link href="/" className="nav-link">
                访客端
              </Link>
              <Link href="/admin" className="nav-link">
                运营后台
              </Link>
            </nav>
          </header>
          {children}
        </div>
      </body>
    </html>
  );
}
