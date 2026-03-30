# Edu CS MVP

面向教培机构的在线招生客服系统模板，覆盖咨询接待、线索登记、FAQ 维护与后台跟进。

当前仓库内的品牌、课程、校区和 FAQ 内容采用标准行业模板，便于在没有客户真实业务资料时完成部署、体验与后续客户化配置。

## 功能概览

- 在线咨询：支持课程、价格、试听、校区等高频问题回复
- 自动登记：识别姓名、手机号、年级、意向科目并沉淀线索
- 线索管理：查看、筛选、编辑线索状态与跟进备注
- FAQ 管理：新增、编辑、启停常见问答规则
- AI 补充：可选接入 OpenAI 处理规则未覆盖的问题
- 数据接入：可切换到 Supabase 承接真实课程、FAQ 与线索

## 目录说明

- `src/app/page.tsx`：访客端首页
- `src/app/admin/page.tsx`：后台总览
- `src/app/admin/leads/page.tsx`：线索管理页
- `src/app/admin/faqs/page.tsx`：FAQ 管理页
- `src/app/api/chat/route.ts`：聊天接口
- `src/app/api/leads/[id]/route.ts`：线索更新接口
- `src/app/api/faqs/route.ts`：FAQ 创建接口
- `src/app/api/faqs/[id]/route.ts`：FAQ 更新接口
- `src/lib/chat.ts`：规则回复、自动登记与 OpenAI 调用逻辑
- `src/lib/knowledge.ts`：标准模板数据
- `src/lib/data.ts`：Supabase / 本地数据访问层
- `src/lib/demo-profile.ts`：标准模板配置
- `supabase/schema.sql`：Supabase 初始化 SQL
- `docs/demo-runbook.md`：部署与交付说明

## 本地启动

```bash
npm install
npm run dev
```

如果 PowerShell 遇到脚本策略限制，可改用：

```powershell
npm.cmd run dev
```

如果本机 `next dev` 有权限问题，也可以先执行：

```powershell
npm.cmd run build
npm.cmd run start
```

默认地址：

- 访客端：`http://localhost:3000`
- 后台：`http://localhost:3000/admin`

## 环境变量

复制 `.env.example` 到 `.env.local` 后按需填写：

```bash
OPENAI_API_KEY=
OPENAI_MODEL=gpt-5-mini
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

说明：

- 不填写 `OPENAI_API_KEY` 时，仅使用规则回复和兜底逻辑
- 不填写 Supabase 相关变量时，系统自动回退到本地标准模板数据

## Supabase 接入

1. 在 Supabase SQL Editor 中执行 `supabase/schema.sql`
2. 在 `.env.local` 中填写：
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
3. 重启开发服务器

接入后：

- 首页课程与 FAQ 优先读取数据库
- 聊天识别到手机号时会自动尝试写入 `leads`
- 线索管理页直接更新 `leads`
- FAQ 管理页直接更新 `faq_entries`

## 标准模板与客户化配置

当前模板适用于中小学家庭的学科与素质教育咨询场景。若需进入客户化交付阶段，建议优先补齐以下内容：

1. 品牌基础信息
2. 课程清单
3. 试听规则
4. 常见问答
5. 敏感口径
6. 线索流转规则

## 交付建议

- 访客端可公开部署为体验入口
- 后台建议增加登录鉴权后再公开访问
- 在真实交付前，建议将模板数据替换为客户实际业务资料
