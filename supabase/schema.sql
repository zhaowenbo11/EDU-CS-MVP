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
  (
    '少儿英语启航班',
    '小学 1-3 年级',
    '适合英语基础薄弱、希望建立学习兴趣和表达自信的孩子，重点提升听说、词汇和课堂互动能力。',
    '周中晚班 / 周末班',
    '参考区间 2800-3600 元 / 24 课时',
    1
  ),
  (
    '初中数学提分班',
    '初一到初三',
    '围绕校内同步和高频考点拆解设计，适合需要补基础、稳成绩或阶段提分的学生。',
    '周六日滚动开班',
    '参考区间 3200-5200 元 / 20 课时',
    2
  ),
  (
    '青少年编程兴趣班',
    '四年级及以上',
    '以 Python 和项目实践为主线，培养逻辑思维、动手能力和科技素养，适合升学规划或竞赛启蒙。',
    '寒暑假集训 / 周末长期班',
    '参考区间 3999-6999 元 / 30 课时',
    3
  )
on conflict do nothing;

insert into public.faq_entries (question, answer, keywords, display_order)
values
  (
    '试听课怎么安排？',
    '支持预约试听。通常会先登记孩子年级、当前基础和方便到校的时间，再由课程顾问确认班型和具体试听时段。',
    array['试听', '体验课', '预约', '试课'],
    1
  ),
  (
    '学费怎么收？',
    '当前页面展示的是参考价格区间，正式报价会结合班型、课时和当期活动政策确认，敏感报价建议由顾问一对一说明。',
    array['学费', '价格', '收费', '多少钱'],
    2
  ),
  (
    '校区在哪里？',
    '当前标准模板默认展示人民广场校区，地址为人民路 88 号 3 层，接待时间为每天 09:30-20:30。交付时可替换为真实校区信息。',
    array['地址', '校区', '位置', '怎么去'],
    3
  ),
  (
    '一个班多少人？',
    '当前标准模板默认小班课 6-12 人，一对一和小组课也可配置。正式交付时建议按真实产品线调整。',
    array['班额', '多少人', '小班', '一对一'],
    4
  )
on conflict do nothing;
