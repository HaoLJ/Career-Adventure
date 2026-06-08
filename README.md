# 企业员工积分互动 Demo（H5）

## 本地运行

1. 安装依赖

```bash
npm install
```

2. 配置环境变量

将 `.env.example` 复制为 `.env`，并填写：

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

3. 启动开发模式

```bash
npm run dev
```

## Vercel 部署（推荐）

本项目已内置 `vercel.json`，支持 `vue-router` 的 History 模式刷新不 404。

1. 将代码推送到 GitHub 仓库
2. 登录 Vercel，点击 `Add New Project`，导入该仓库
3. 在 `Settings -> Environment Variables` 配置：
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. 部署后拿到公网 `https://...vercel.app` 链接，直接分享给同事打开即可
