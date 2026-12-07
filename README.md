# 和平精英 · AI 智能学习平台

这是一个可部署的 Next.js 项目开发底座，保留移动端四列门户首页与 12 个独立功能入口。

## 已包含
- 首页门户及 12 个可点击功能页面
- 注册 / 登录页面（Supabase Auth）
- 个人中心（读取登录状态、退出登录）
- 服务端 AI 对话 API（OpenAI，密钥仅在服务端）
- Supabase PostgreSQL 表结构与行级安全策略（RLS）
- 管理后台页面骨架

## 重要：上线前必须完成
1. 创建 Supabase 项目，将 `database-schema.sql` 全部粘贴到 Supabase SQL Editor 执行。
2. 在 Supabase 项目设置中获取 Project URL 与 anon/public key。
3. 在 Railway 项目 Variables 设置：
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `OPENAI_API_KEY`（启用 AI 时需要）
   - `OPENAI_MODEL`（可选，默认 gpt-4o-mini）
4. 在 Supabase Authentication URL Configuration 中填写 Railway 分配的站点 URL。
5. 在 Railway 生成域名并检查部署日志。

## 本地开发
- Node.js 20+
- `npm install`
- 复制 `.env.example` 为 `.env.local` 并填写环境变量
- `npm run dev`

## 当前边界
本项目是完整网站的开发底座，不应误认为已经达到商用生产状态。账号注册登录依赖你创建并配置 Supabase 项目；AI 对话依赖有效的服务端 OpenAI API Key。当前管理后台尚未完成真正的管理员角色鉴权、用户管理、统计报表；资料上传/向量检索、学习记录持久化、支付、审计、速率限制和安全测试仍需继续开发。不要把 API 密钥提交到 GitHub，也不要在聊天中发送密码或密钥。
