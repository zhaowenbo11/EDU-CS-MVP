import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Edu CS MVP",
  description: "教培自动回复客服 MVP，适合单人创业快速验证。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[radial-gradient(circle_at_top,#1e3a8a_0%,#0f172a_42%,#020617_100%)] text-slate-950">
        <div className="min-h-screen">
          <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6 md:px-10 lg:px-12">
            <Link href="/" className="flex items-center gap-3 text-white">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-cyan-300 text-sm font-semibold text-slate-950">
                EDU
              </span>
              <span className="text-sm font-medium tracking-[0.24em] text-slate-200 uppercase">
                Customer Service MVP
              </span>
            </Link>
            <nav className="flex items-center gap-3">
              <Link href="/" className="nav-link">
                访客端
              </Link>
              <Link href="/admin" className="nav-link">
                后台概览
              </Link>
            </nav>
          </header>
          {children}
        </div>
      </body>
    </html>
  );
}
