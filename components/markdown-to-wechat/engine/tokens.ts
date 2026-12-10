import { ArticleMeta, ColorPalette, CustomColors, DecorModules, FontSizeOption, LayoutTheme, PaletteColorKey, PaletteColors } from './types'

export const DEFAULT_ARTICLE_META: ArticleMeta = {
  avatar: '',
  author: '唯知AI',
  date: '',
  category: 'KEEP SHARE • 资源',
  tags: ' 实战经验,Skill',
  ending: `我是 唯知AI，持续分享一线实践与长期观察
如果觉得今天这篇有收获，欢迎关注、点赞、转发，我们下篇见`
}

export const DEFAULT_DECOR_MODULES: DecorModules = {
  banner: true,
  toc: true,
  heading: true,
  blockDecor: true,
  divider: true,
  tail: true
}

export const EMPTY_DECOR_MODULES: DecorModules = {
  banner: false,
  toc: false,
  heading: false,
  blockDecor: false,
  divider: false,
  tail: false
}

export const PALETTE_COLOR_FIELDS: { key: PaletteColorKey; label: string }[] = [
  { key: 'bg', label: '正文底色' },
  { key: 'heading', label: '标题' },
  { key: 'strong', label: '重点加粗' },
  { key: 'headingDecor', label: '标题装饰' },
  { key: 'divider', label: '分割线' },
  { key: 'listMarker', label: '列表标记' },
  { key: 'tableAccent', label: '表格' },
  { key: 'inlineCodeText', label: '行内代码文字' },
  { key: 'inlineCodeBg', label: '行内代码底色/阴影' },
  { key: 'blockquoteAccent', label: '引用' }
]

export const POPULAR_PALETTES: ColorPalette[] = [
  {
    id: 'tech-blue',
    name: '科技蓝',
    colors: {
      bg: '#ffffff',
      heading: '#0f172a',
      strong: '#2563eb',
      headingDecor: '#3b82f6',
      divider: '#cbd5e1',
      listMarker: '#1e40af',
      tableAccent: '#edf2f9',
      inlineCodeText: '#1e3a8a',
      inlineCodeBg: '#edf2f9',
      blockquoteAccent: '#1d4ed8'
    }
  },
  {
    id: 'emerald-green',
    name: '翡翠绿',
    colors: {
      bg: '#ffffff',
      heading: '#0d2b20',
      strong: '#059669',
      headingDecor: '#10b981',
      divider: '#cbd8d1',
      listMarker: '#047857',
      tableAccent: '#ebf5f0',
      inlineCodeText: '#065f46',
      inlineCodeBg: '#ebf5f0',
      blockquoteAccent: '#047857'
    }
  },
  {
    id: 'graphite-black',
    name: '石墨黑',
    colors: {
      bg: '#ffffff',
      heading: '#18181b',
      strong: '#18181b',
      headingDecor: '#52525b',
      divider: '#e4e4e7',
      listMarker: '#3f3f46',
      tableAccent: '#f4f4f5',
      inlineCodeText: '#27272a',
      inlineCodeBg: '#f4f4f5',
      blockquoteAccent: '#3f3f46'
    }
  },
  {
    id: 'vibrant-orange',
    name: '活力橙',
    colors: {
      bg: '#ffffff',
      heading: '#3b1c08',
      strong: '#d4540a',
      headingDecor: '#f97316',
      divider: '#e2d5c8',
      listMarker: '#c2410c',
      tableAccent: '#f8efe7',
      inlineCodeText: '#9a3412',
      inlineCodeBg: '#f8efe7',
      blockquoteAccent: '#c2410c'
    }
  },
  {
    id: 'sakura-pink',
    name: '樱花粉',
    colors: {
      bg: '#ffffff',
      heading: '#421324',
      strong: '#E15A81',
      headingDecor: '#E15A81',
      divider: '#e3ccd4',
      listMarker: '#B93A60',
      tableAccent: '#f8ecf0',
      inlineCodeText: '#9d2c4e',
      inlineCodeBg: '#f8ecf0',
      blockquoteAccent: '#B93A60'
    }
  },
  {
    id: 'lavender-purple',
    name: '薰衣紫',
    colors: {
      bg: '#ffffff',
      heading: '#2a143d',
      strong: '#8b4bc4',
      headingDecor: '#9C5FC9',
      divider: '#d8cfe3',
      listMarker: '#7339A3',
      tableAccent: '#f2ecf6',
      inlineCodeText: '#5b2b82',
      inlineCodeBg: '#f2ecf6',
      blockquoteAccent: '#7339A3'
    }
  },
  {
    id: 'midnight-black',
    name: '午夜黑',
    colors: {
      bg: '#0B0F17',
      heading: '#E6EDF3',
      strong: '#E06C75',
      headingDecor: '#3872D9',
      divider: '#1E293B',
      listMarker: '#5C93E8',
      tableAccent: '#131A26',
      inlineCodeText: '#93C5FD',
      inlineCodeBg: '#162032',
      blockquoteAccent: '#4E80DB'
    }
  }
]

export interface TypographyMetrics {
  lineHeight: string
  letterSpacing: string
  paragraphMarginBottom: string
  listItemMarginBottom: string
  listBlockMarginBottom: string
  h2MarginTopFirst: string
  h2MarginTop: string
  h2MarginBottom: string
  h3MarginTop: string
  h3MarginBottom: string
  h4MarginTop: string
  h4MarginBottom: string
  imageMarginY: string
}

export function getTypographyMetrics(fontSize: FontSizeOption | number): TypographyMetrics {
  return {
    lineHeight: '1.85',
    letterSpacing: '0.3px',
    paragraphMarginBottom: `${Math.round(fontSize * 1.2)}px`,
    listItemMarginBottom: `${Math.round(fontSize * 0.65)}px`,
    listBlockMarginBottom: `${Math.round(fontSize * 1.2)}px`,
    h2MarginTopFirst: `${Math.round(fontSize * 2)}px`,
    h2MarginTop: `${Math.round(fontSize * 3.1)}px`,
    h2MarginBottom: `${Math.round(fontSize * 1.4)}px`,
    h3MarginTop: `${Math.round(fontSize * 1.9)}px`,
    h3MarginBottom: `${Math.round(fontSize * 0.8)}px`,
    h4MarginTop: `${Math.round(fontSize * 1.4)}px`,
    h4MarginBottom: `${Math.round(fontSize * 0.55)}px`,
    imageMarginY: '28px'
  }
}

export function getThemePalettes(theme: LayoutTheme): ColorPalette[] {
  return [
    {
      ...theme.defaultPalette,
      name: `默认•${theme.name}`
    },
    ...POPULAR_PALETTES
  ]
}

export function resolvePaletteColors(theme: LayoutTheme, paletteId: string, customColors: CustomColors): PaletteColors {
  const palettes = getThemePalettes(theme)
  const base = palettes.find((p) => p.id === paletteId) || theme.defaultPalette
  if (paletteId === 'custom') {
    return { ...base.colors, ...customColors }
  }
  return base.colors
}

export function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace('#', '')
  const normalized =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean
  const intVal = parseInt(normalized, 16)
  if (Number.isNaN(intVal)) return `rgba(37, 99, 235, ${alpha})`
  const r = (intVal >> 16) & 255
  const g = (intVal >> 8) & 255
  const b = intVal & 255
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

export function isDarkHex(hex: string): boolean {
  const clean = hex.replace('#', '')
  const normalized =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean
  if (normalized.length !== 6) return false
  const r = parseInt(normalized.slice(0, 2), 16)
  const g = parseInt(normalized.slice(2, 4), 16)
  const b = parseInt(normalized.slice(4, 6), 16)
  if ([r, g, b].some(Number.isNaN)) return false
  return (r * 299 + g * 587 + b * 114) / 1000 < 140
}

export function getContrastTextColor(bgHex: string, lightText = '#FFFFFF', darkText = '#111827'): string {
  return isDarkHex(bgHex) ? lightText : darkText
}

export function escapeHtml(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;')
}

export function formatEndingHtml(ending: string, authorName: string, highlightColor: string): string {
  let html = escapeHtml(ending)
  const escapedAuthor = escapeHtml(authorName)
  if (escapedAuthor) {
    html = html.split(escapedAuthor).join(`<strong style="color:${highlightColor};font-weight:700;">${escapedAuthor}</strong>`)
  }
  return html.replace(/\r?\n/g, '<br />')
}

export function resolveTagList(tags: string, limit = 3): string[] {
  const parse = (raw: string) =>
    raw
      .split(/[,，]/)
      .map((t) => t.trim())
      .filter(Boolean)
      .slice(0, limit)
  const list = parse(tags)
  return list.length > 0 ? list : parse(DEFAULT_ARTICLE_META.tags)
}

export const SAMPLE_MARKDOWN = `# AI 时代，如何打造一款好看的公众号排版工具

> 好的排版工具，不是把样式硬塞给作者，而是把克制的审美、工程化的规则与实时预览能力融为一体。

在 AI 辅助开发普及的今天，独立打造一款轻量好用的**公众号排版工具**，早已不再需要从零造轮子。只要选对设计基准、善用 \`Codex\` 与 \`Antigravity\` 等工具，过去繁琐的样式调试完全可以~~手动硬写~~高效自动化。

![封面示意：AI 时代公众号排版工具构建路径]()

## 参考优秀的版面设计

动手写代码前，先确立视觉基准。优秀的阅读体验往往来自克制的留白、清晰的层级与稳定的字号节奏。

- **字体与行距**：正文保持舒适行高，中英文混排留出呼吸感。
- **色彩克制**：主色只用于标题装饰与重点强调，避免大面积高饱和色块。
- **结构统一**：卡片、引用与分割线维持一致的圆角与边距规范。

## 合理利用 AI 工具

借助 \`Codex\`、\`Antigravity\` 等 AI 编程助手，可以把*重复的样式适配*和*微信内联 CSS 兼容*交给模型快速生成与迭代。

> [!TIP] 建议
> 在 Angent 里装合适的 SKILL 能有效提高 AI 帮你完成任务的效率，包括去 AI 味的 SKILL 等。

## 安装优秀的 Skill，参考项目架构排版

与其每次靠长 Prompt 临时描述规则，不如安装成熟的排版 Skill，直接复用经过验证的项目架构与主题 Token 设计：

### 安装 Skill

引入专注公众号内联样式与设计规范的 Skill。

### 对齐架构

参考成熟项目的 \`tokens\` 分层，将颜色、字号与版式解耦。

### 稳定输出

让 AI 严格按规范编译 Markdown，减少样式漂移。

## 实时调整方案与主题 Token 示例

通过可配置的颜色与版式 Token，边写边看、即时微调，才能快速找到最顺眼的呈现效果：

\`\`\`ts
export const themeToken = {
  heading: '#0f172a',
  accent: '#2563eb',
  inlineCodeBg: '#eff6ff',
  realtimePreview: true
}
\`\`\`

| 阶段 | 核心动作 | 关键产出 |
| :--- | :--- | :--- |
| 版面参考 | 提炼留白、字号与配色比例 | 视觉基准规范 |
| 工具协同 | 使用 Codex / Antigravity 生成样式 | 内联 HTML 引擎 |
| Skill 复用 | 安装排版 Skill 与参考项目架构 | 主题 Token 体系 |
| 实时调整 | 所见即所得微调配色与间距 | 稳定可发布的成稿 |

---

如果你也想快速打磨自己的公众号排版工作流，可以关注微信公众号 **唯知AI**，后续分享更多优秀、有趣的公众号工具。
`
