---
name: weiz-ui-design
description: >-
  weiz-tools（知了工具箱）线条化极简 UI 设计与实现指南。基于 Next.js 16、Tailwind CSS v4、Radix UI、lucide-react、tw-animate-css 与现代蓝色主题（#2563eb / #3b82f6），确保所有页面严格遵循 .agent/ui/DESIGN.md。
---

# weiz-ui-design

所有页面与组件开发必须以 `.agent/ui/DESIGN.md` 和 `app/globals.css` 为唯一视觉基准。

## 核心规范与实现检查清单

### 1. 风格基调：线条化与简洁化
- **1px 线框骨架**：优先使用 `1px` 水平/垂直分割线（`border-b`、`border-x`、`divide-x`、`divide-y`）组织页面与卡片层级，保持 Flat-First，**禁止厚重阴影与多余装饰性图形**。
- **首屏直达工具**：目录页顶部导航之下直接放置紧凑检索与分类筛选条，首屏即展示工具卡片网格；**不使用占满首屏的大 Hero 框**，推荐模块按需省略，确保用户打开即可搜索、过滤与进入工具。

### 2. 现代蓝色主题与双模式 Token
- 主色使用高对比现代蓝 `--color-main`（Light `#2563eb` / Dark `#3b82f6`），悬停 `--color-main-hover`（`#1d4ed8` / `#60a5fa`），浅底高亮 `--color-main-soft` / `bg-accent`。
- 所有色彩必须使用语义 Tailwind Token（`bg-background`、`bg-card`、`bg-secondary`、`text-foreground`、`text-muted-foreground`、`border-border`、`text-main`、`bg-main`），严禁硬编码十六进制色值。

### 3. 组件、图标与动效（对齐 `package.json`）
- **UI 原语**：优先复用 `components/ui/`（`Button`、`Card`、`Badge`、`Input`、`Separator`）与 `cva` 变体。
- **图标**：统一使用 `lucide-react`（常规 `size-4`）。
- **字体**：正文使用 `font-sans`（`Inter` + 系统中文无衬线），计数、快捷键（`/`、`⌘K`）、代码与数值使用 `font-mono tabular-nums`。
- **动效（React Bits + tw-animate-css）**：
  - 页面/卡片/标题微动效优先使用 `React Bits`（`DavidHDev/react-bits`）的 **`TS-TW`（TypeScript + Tailwind CSS）变体**，按需引入 `FadeContent`、`AnimatedContent`、`BlurText`、`CountUp`、`SpotlightCard` 等轻量组件（引入前检查 `motion` / `gsap` 等 peer 依赖，时长控制在 `150ms–350ms`）。
  - 禁止在目录页或工具工作台引入重型 WebGL/Three.js 背景组件；卡片悬停保持 `150ms ease` 边框/底色过渡，浮层/下拉菜单使用 `tw-animate-css`（`animate-in fade-in-0 zoom-in-95 duration-150`）。

### 4. 工具详情页（Workbench）
- 保持统一顶栏与 `1px` 分割线，首屏直达交互工作台（双栏输入/输出或参数栏 + 实时画布），禁止冗余介绍文案。
