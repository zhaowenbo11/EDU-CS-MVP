# Edu CS MVP

面向教培机构的招生客服演示项目，适合拿去做客户讲解、内部试跑和首批需求验证。

当前仓库内的品牌、校区、课程和 FAQ 为虚拟演示资料，目的是在没有客户真实业务内容时，先完整展示产品能力和流程。

## 当前能力

- 访客端聊天演示：支持课程、价格、试听、校区等高频问题回复
- 自动留资：识别姓名、手机号、年级、意向科目并沉淀线索
- 运营后台：查看线索、修改状态、分配顾问、记录备注
- FAQ 管理：新增、编辑、启停常见问答规则
- OpenAI 可选：未配置时默认使用规则和本地 mock 数据
- Supabase 可选：接入后可读取真实课程、FAQ 和线索数据

## 关键目录

- `src/app/page.tsx`：访客端首页
- `src/app/admin/page.tsx`：运营后台总览
- `src/app/admin/leads/page.tsx`：线索管理页
- `src/app/admin/faqs/page.tsx`：FAQ 管理页
- `src/app/api/chat/route.ts`：聊天接口
- `src/app/api/leads/[id]/route.ts`：线索更新接口
- `src/app/api/faqs/route.ts`：FAQ 创建接口
- `src/app/api/faqs/[id]/route.ts`：FAQ 更新接口
- `src/lib/chat.ts`：规则回复、留资识别、OpenAI 补充逻辑
- `src/lib/knowledge.ts`：本地演示数据
- `src/lib/data.ts`：Supabase / mock 数据访问层
- `supabase/schema.sql`：Supabase 初始化 SQL

## 启动

```bash
npm install
npm run dev
```

如果 PowerShell 遇到脚本策略限制，可以改用：

```powershell
npm.cmd run dev
```

如果本机 `next dev` 有权限问题，也可以先执行：

```powershell
npm.cmd run build
npm.cmd run start
```

访客端地址：`http://localhost:3000`

后台地址：`http://localhost:3000/admin`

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

- 不填 `OPENAI_API_KEY` 时，只使用规则和兜底回复
- 不填 Supabase 变量时，首页、后台和聊天接口会自动回退到本地 mock 数据

## Supabase 接入

1. 在 Supabase SQL Editor 执行 `supabase/schema.sql`
2. 在 `.env.local` 中填写 `NEXT_PUBLIC_SUPABASE_URL`、`NEXT_PUBLIC_SUPABASE_ANON_KEY`、`SUPABASE_SERVICE_ROLE_KEY`
3. 重启开发服务器

接入后：

- 首页课程和 FAQ 优先读取数据库
- 聊天识别到手机号时会自动尝试写入 `leads`
- 线索管理页直接更新 `leads`
- FAQ 管理页直接更新 `faq_entries`

## 客户演示建议

建议按这个顺序演示：

1. 在首页先问一个高频问题，例如“试听课怎么安排？”
2. 再输入一条留资信息，例如“李女士 13800138000 初二 数学”
3. 打开后台线索页，展示新增线索、状态更新和顾问备注
4. 打开 FAQ 管理页，展示规则口径可以由运营自己维护

## 如果你还没有真实业务资料

可以先把这个项目当成“行业通用演示版”使用，不影响客户理解产品价值。后续只要补这几类信息，就可以很快替换成客户版本：

1. 品牌基础信息
2. 课程清单
3. 试听规则
4. 常见问答
5. 敏感话术
6. 线索跟进规则

## 下一步建议

1. 把真实课程、价格区间和试听规则替换进 `src/lib/knowledge.ts` 或 Supabase
2. 补齐真实 FAQ 和敏感话术口径
3. 接入正式数据库后保留真实线索流转记录
4. 根据客户需求再决定是否接公众号、企业微信或小程序
