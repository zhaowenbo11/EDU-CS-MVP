# Edu CS MVP

一个面向教培机构的自动回复客服 MVP，适合单人创业阶段快速演示、内部试跑和首单验证。

## 当前能力

- 访客聊天页
- 规则优先的 FAQ / 课程 / 地址 / 试听 / 退费问答
- 手机号识别与留资确认
- 后台概览页
- 线索管理页，可更新状态、顾问、备注
- FAQ 管理页，可新增、编辑、启用、停用 FAQ
- 可选 OpenAI 补答能力
- Supabase 可选接入，未配置时自动回退到本地 mock 数据

## 目录

- `src/app/page.tsx`: 访客端首页
- `src/app/admin/page.tsx`: 运营后台首页
- `src/app/admin/leads/page.tsx`: 线索管理页
- `src/app/admin/faqs/page.tsx`: FAQ 管理页
- `src/app/api/chat/route.ts`: 聊天接口
- `src/app/api/leads/[id]/route.ts`: 线索更新接口
- `src/app/api/faqs/route.ts`: FAQ 创建接口
- `src/app/api/faqs/[id]/route.ts`: FAQ 更新接口
- `src/lib/chat.ts`: 规则匹配、留资识别、OpenAI 调用
- `src/lib/knowledge.ts`: 本地 mock 知识库
- `src/lib/data.ts`: Supabase / mock 数据访问层

## 启动

```bash
npm install
npm run dev
```

Windows PowerShell 如果遇到脚本策略限制，可改用：

```powershell
npm.cmd run dev
```

如果你的机器上 `next dev` 会因为权限报错，可先用：

```powershell
npm.cmd run build
npm.cmd run start
```

打开 `http://localhost:3000` 查看访客端，打开 `http://localhost:3000/admin` 查看后台页。

## 环境变量

复制 `.env.example` 为 `.env.local`，然后按需填写：

```bash
OPENAI_API_KEY=
OPENAI_MODEL=gpt-5-mini
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

如果不填写 `OPENAI_API_KEY`，系统会只使用本地规则和兜底回复。  
如果不填写 Supabase 环境变量，首页、后台和聊天接口会自动使用本地 mock 数据，不影响演示。

## Supabase 接入

1. 在 Supabase SQL Editor 运行 `supabase/schema.sql`
2. 在 `.env.local` 填入 `NEXT_PUBLIC_SUPABASE_URL` 和 `SUPABASE_SERVICE_ROLE_KEY`
3. 重新启动开发服务器

接入后：

- 首页课程与 FAQ 优先读取数据库
- 后台线索优先读取 `leads` 表
- 聊天中识别到手机号时会自动尝试写入 `leads`
- FAQ 管理页会直接写入 `faq_entries`

## FAQ 是什么

FAQ 是 `Frequently Asked Questions`，也就是“常见问题与标准答案”。

在这个项目里，FAQ 不是一个“帮助中心页面”这么简单，它是自动客服最稳定、最可控的一层知识：

- 家长反复问的问题，可以直接用 FAQ 回答
- 价格、试听、地址、上课时间这类固定口径，很适合先走 FAQ
- FAQ 的命中成本低、速度快、风险小，比让 AI 每次自由生成更稳
- 当 FAQ 覆盖率上来后，人工客服压力会明显下降

对教培机构来说，FAQ 通常应该优先沉淀这些内容：

- 试听课怎么安排
- 学费怎么收
- 校区在哪里
- 适合什么年龄或年级
- 上课时间怎么排
- 能不能补课、怎么请假
- 退费流程怎么走

所以你现在做的 FAQ 管理页，本质上是在给自动客服做“可维护的标准口径库”。

## 下一步建议

1. 用真实课程资料替换 `src/lib/knowledge.ts` 中的 mock 数据
2. 把真实 FAQ 和关键词录进 `faq_entries`
3. 增加顾问登录、权限控制和人工接管
4. 再决定是否接公众号、企微或小程序
