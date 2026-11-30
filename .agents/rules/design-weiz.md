---
trigger: always_on
---

# weiz-tools UI 设计强制规范

1. 在设计、新增或修改任何页面（首页、分类页、工具工作台页面）及 UI 组件时，必须严格遵循 [DESIGN.md](file:///Users/weiz/workspace/tools/weiz-tools/.agent/ui/DESIGN.md) 与 [globals.css](file:///Users/weiz/workspace/tools/weiz-tools/app/globals.css)。
2. 涉及前端界面设计与样式开发时，先加载 `.agents/skills/weiz-ui-design/SKILL.md` 并对照核查：
   - **线条化与简洁化**：以 `1px` 细线分割（`border-border` / `divide-*` / `.card-style`）构建扁平层级，禁止厚重阴影与装饰噪音。
   - **首屏直达工具**：首页/目录页首屏直接展示搜索、分类筛选与工具网格，不使用占屏大 Hero，方便用户快速查找与过滤工具。
   - **蓝色主题与双模式**：以现代高对比蓝色（Light `#2563eb` / Dark `#3b82f6`，`--color-main`）为主色，全部使用语义 CSS Token 兼容 Light / Dark 双模式。
   - **技术栈对齐**：复用 `components/ui/`（Radix UI + CVA）与 `lucide-react` 图标；页面与交互动效优先按需引入 `React Bits`（`DavidHDev/react-bits`，`TS-TW` 变体，轻量克制且避免重型 WebGL 背景），浮层过渡使用 `tw-animate-css`。
