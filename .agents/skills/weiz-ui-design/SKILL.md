---
name: weiz-ui-design
description: >-
  weiz-tools（知了工具箱）统一 UI 设计与实现指南。结合 Next.js 16、Tailwind CSS v4、Radix UI、lucide-react、tw-animate-css 与主色 #409eff，确保所有页面严格遵循 .agent/ui/DESIGN.md。
---

# weiz-ui-design

所有页面与组件开发必须以 `.agent/ui/DESIGN.md` 和 `app/globals.css` 为唯一视觉基准。

## 核心规范与实现检查清单

### 1. 组件与图标复用
- **UI 原语**：优先复用 `components/ui/`（`Button`、`Card`、`Badge`、`Input`、`Separator`）及 `cva` 变体，避免重复编写原生样式。
- **图标**：统一使用 `lucide-react`（常规 `size-4` / `16px`，卡片图标 `size-5` / `20px`），禁止混用其他图标库。
- **主题**：通过 `next-themes` 驱动 `.dark` 类，所有颜色必须使用语义 Token（`bg-background`、`bg-card`、`text-foreground`、`text-muted-foreground`、`border-border`、`text-main`、`bg-main-soft` 等），禁止硬编码浅色/深色hex。

### 2. 品牌主色 `#409eff` 与双模式
- 主色调为 `#409eff`（`--color-main`），悬停为 `--color-main-hover`（Light `#2b87eb` / Dark `#66b1ff`），浅底高亮为 `--color-main-soft` / `bg-accent`。
- 激活态分类胶囊与强结构按钮使用高对比 `--primary`（Light `#0f172a` 白字 / Dark `#f8fafc` 黑字），`#409eff` 用于品牌微点缀、焦点环（`ring`）、链接高亮及卡片悬停边框混色。

### 3. 布局与卡片结构
- **容器**：`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`。
- **首页目录**：`.geist-grid-bg` 技术网格 Hero（左主入口 + `/` 搜索 + 右推荐列表）+ `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4` 工具网格。
- **工具卡片**：复用 `Card` + `.card-style`（图标 + 标题 + 2 行截断描述 + 底部 `1px` 分割线 + 分类名 + `ArrowUpRight`）。
- **工具详情页**：首屏直达交互工作台（顶部工具条 + 双栏/控制+预览区），禁止冗余介绍。

### 4. 动效与层级
- 坚持 **Flat-First**：默认 `1px` 细边框无厚重阴影。
- 微交互使用 `150ms ease`（边框高亮 + 轻微位移）；弹出层/菜单使用 `tw-animate-css`（`animate-in fade-in-0 zoom-in-95`）。
