# 知了工具箱 Zhilio Toolbox

简体中文 | [English](./README.en.md)

## 项目简介

**知了工具箱** ——一站式在线工具平台

它是一个现代、高效、开箱即用的极简开发者与数字工作流工作台。零延迟即开即用。

## 技术架构

- **框架**：Next.js 16 (App Router)
- **语言**：TypeScript + React 19
- **样式**：Tailwind CSS v4 + `tw-animate-css`
- **UI 组件与图标**：Radix UI、`lucide-react`、`class-variance-authority`、`clsx`、`tailwind-merge`
- **主题与国际化**：`next-themes`（Light / Dark 双模式）+ 自定义 `lib/i18n`
- **内容处理**：`marked`、`highlight.js`
- **部署平台**：Cloudflare Workers + OpenNext (`@opennextjs/cloudflare`、`wrangler`)
- **运行环境**：Node.js 22 + pnpm

## 目录结构

- `app/`：Next.js 应用入口、全局样式与页面路由（含 `tools/`、`about/`）
- `components/`：通用 UI 组件（`ui/`）及各工具核心组件（如 `markdown-to-wechat/`、`oppo-widget-cover/`）
- `data/tools.ts`：工具元数据与分类配置
- `lib/`：工具函数与国际化模块（`i18n/`）
- `public/`：静态资源与工具预览图
- `wrangler.toml` / `open-next.config.ts`：Cloudflare Workers 部署配置

## 核心功能

- 首页工具网格展示、实时搜索与分类筛选
- 工具置顶收藏（`localStorage` 持久化）
- 推荐工具展示与独立工具工作台页面
- 响应式布局、Light / Dark 双模式与中英文切换

## 工具列表

- **MD 转公众号**（`/tools/markdown-to-wechat`）：在线 Markdown 转微信公众号富文本排版工具，支持多主题切换与一键复制
- **OPPO 组件封面**（`/tools/oppo-widget-cover`）：OPPO 手机桌面小组件封面图生成器
- **其他工具入口**（定义于 `data/tools.ts`）：JSON 格式化、Base64 编解码、颜色选择器、时间戳转换、HTML 转 MD、MD 格式化、MD 多格式导出、MD 转小红书、URL 编解码、UUID 生成器、Hash 生成器、单位转换

## 本地开发

```bash
pnpm install
pnpm dev
```

打开浏览器访问 `http://localhost:3000`。

## 运行脚本

- `pnpm dev`：启动本地开发服务器
- `pnpm build`：Next.js 生产构建
- `pnpm start`：运行生产构建
- `pnpm lint`：执行 ESLint 检查
- `pnpm cf:build`：OpenNext Cloudflare 构建
- `pnpm cf:preview`：构建并启动 Wrangler 本地预览
- `pnpm cf:deploy` / `pnpm deploy`：构建并部署到 Cloudflare Workers

## 部署说明

项目通过 `wrangler.toml` 配置 Cloudflare Workers（入口 `.open-next/worker.js`，静态资源 `.open-next/assets`）。部署前请确保已完成 `wrangler` 登录认证。

## 扩展工具

1. 在 `data/tools.ts` 中新增工具配置项。
2. 在 `app/tools/<id>/page.tsx` 新增独立工具页面，或在 `app/tools/[id]/page.tsx` 中扩展。
