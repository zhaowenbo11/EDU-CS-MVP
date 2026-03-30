create extension if not exists pgcrypto;

create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  audience text not null,
  summary text not null,
  schedule text not null,
  price text not null,
  active boolean not null default true,
  display_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.faq_entries (
  id uuid primary key default gen_random_uuid(),
  question text not null,
  answer text not null,
  keywords text[] not null default '{}',
  active boolean not null default true,
  display_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  grade text,
  subject text,
  course text,
  channel text not null default 'website',
  owner text,
  status text not null default '新线索',
  note text,
  created_at timestamptz not null default now()
);

insert into public.courses (name, audience, summary, schedule, price, display_order)
values
  ('少儿英语启航班', '小学 1-3 年级', '适合基础薄弱或刚建立英语兴趣的学生，重点提升听说、单词量和课堂表达。', '周中晚班 / 周末班', '参考区间 2800-3600 元 / 24 课时', 1),
  ('初中数学提分班', '初一到初三', '按校内同步 + 高频考点拆解设计，适合需要补基础、稳成绩或冲刺提分的学生。', '周六日滚动开班', '参考区间 3200-5200 元 / 20 课时', 2),
  ('青少年编程兴趣班', '四年级以上', '围绕 Python 与项目实作建立逻辑思维，适合有科技兴趣、想参加竞赛或升学规划的家庭。', '寒暑假集训 / 周末长期班', '参考区间 3999-6999 元 / 30 课时', 3)
on conflict do nothing;

insert into public.faq_entries (question, answer, keywords, display_order)
values
  ('试听课怎么安排？', '少儿英语和初中数学都支持体验课预约。通常需要先登记孩子年级、当前基础和方便到店时间，再由顾问确认排课。', array['试听', '体验课', '预约'], 1),
  ('学费怎么收？', '当前页面展示的是参考区间，实际费用会结合班型、课时和活动政策确认。涉及具体报价时建议转顾问或人工确认。', array['学费', '价格', '收费'], 2),
  ('校区在哪里？', '演示版默认显示人民广场校区，地址为人民路 88 号 3 层。真实上线时请替换为你的校区数据表。', array['地址', '校区', '位置'], 3)
on conflict do nothing;
