---
trigger: always_on
---

# weiz-tools UI 设计强制规范

1. 在设计、新增或修改任何页面（首页、分类页、工具工作台页面）及 UI 组件时，必须严格遵循 [DESIGN.md](file:///Users/weiz/workspace/tools/weiz-tools/.agent/ui/DESIGN.md) 与 [globals.css](file:///Users/weiz/workspace/tools/weiz-tools/app/globals.css) 的规范。
2. 涉及前端界面设计与样式开发时，先加载 `.agents/skills/weiz-ui-design/SKILL.md` 并对照核查：
   - **主色与双模式**：以 `#409eff`（`--color-main`）作为品牌主色，所有色彩必须使用语义 CSS Token，同时兼容 Light 与 Dark 双模式。
   - **组件与图标**：优先复用 `components/ui/`（Radix UI + CVA）与 `lucide-react` 图标；弹出浮层使用 `tw-animate-css` 轻量动效。
   - **扁平与布局**：保持 Flat-First `1px` 细边框层级（`.card-style`），目录页统一 `4` 列响应式卡片，工具页首屏直达交互工作台。
