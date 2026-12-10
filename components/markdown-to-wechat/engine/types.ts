export type ThemeId =
  | 'knowledge-card'
  | 'swimming-pool'
  | 'social-feed'
  | 'editorial-journal'
  | 'travel-postcard'
  | 'hacker-terminal'
  | 'ink-landscape'
  | 'film-strip'
  | 'cyberpunk'

export type HeadingNumbering = 'numeric' | 'none'

export type CalloutType = 'note' | 'tip' | 'important' | 'warning' | 'caution'

export type MotionId =
  | 'meridian-grid'
  | 'lotus-leap'
  | 'precision-gear'
  | 'glow-terminal'
  | 'acoustic-wave'
  | 'celestial-orbit'
  | 'origami-prism'
  | 'zen-ripple'
  | 'falling-leaves'

export type PreviewWidth = 'auto' | 375 | 402 | 440

export type FontSizeOption = 14 | 15 | 16 | 17

export type DecorModuleKey =
  | 'banner'
  | 'toc'
  | 'heading'
  | 'blockDecor'
  | 'divider'
  | 'tail'

export type DecorModules = Record<DecorModuleKey, boolean>

export interface PaletteColors {
  bg: string // 正文底色
  heading: string // 标题
  strong: string // 重点加粗
  headingDecor: string // 标题装饰
  divider: string // 分割线
  listMarker: string // 列表标记
  tableAccent: string // 表格
  inlineCodeText: string // 行内代码文字
  inlineCodeBg: string // 行内代码底色/阴影
  blockquoteAccent: string // 引用
}

export type PaletteColorKey = keyof PaletteColors

export interface ColorPalette {
  id: string
  name: string
  colors: PaletteColors
}

export type CustomColors = Partial<PaletteColors>

export interface ArticleMeta {
  avatar: string
  author: string
  date: string
  category: string
  tags: string
  ending: string
}

export interface RenderContext {
  theme: LayoutTheme
  motion: MotionPreset
  decorModules: DecorModules
  animated: boolean
  headingNumbering: HeadingNumbering
  colors: PaletteColors
  isDarkBg: boolean
  fontSize: FontSizeOption
  author: string
  dateStr: string
  meta: ArticleMeta
}

export interface MotionPreset {
  id: MotionId
  name: string
  renderBannerMotion: (colors: PaletteColors, animated: boolean) => string
  renderBannerFrame: (
    innerHtml: string,
    colors: PaletteColors,
    animated: boolean
  ) => string
  renderTocDecor: (colors: PaletteColors, animated: boolean) => string
  renderSectionBadge: (
    colors: PaletteColors,
    animated: boolean,
    index: number
  ) => string
  renderSectionRail: (colors: PaletteColors, animated: boolean, index: number) => string
  renderImagePlaceholder: (
    caption: string,
    ratio: string,
    colors: PaletteColors,
    animated: boolean
  ) => string
  renderBlockquoteDecor: (colors: PaletteColors, animated: boolean) => string
  renderH3Marker: (colors: PaletteColors, animated: boolean) => string
  renderEndingDecor: (colors: PaletteColors, animated: boolean) => string
  renderCodeBadge: (colors: PaletteColors, animated: boolean) => string
  renderDivider: (colors: PaletteColors, animated: boolean) => string
  renderTail: (colors: PaletteColors, animated: boolean, label?: string) => string
}

export interface LayoutTheme {
  id: ThemeId
  name: string
  defaultPalette: ColorPalette
  text: string
  textMuted: string
  borderColor: string
  codeBorder?: string
  bodyFontFamily?: string
  headingFontFamily?: string
  paragraphStyle?: {
    lineHeight?: string
    letterSpacing?: string
    textAlign?: 'justify' | 'left'
    marginBottom?: string
  }
  slots: {
    renderBanner?: (title: string, ctx: RenderContext) => string
    renderToc?: (headings: string[], ctx: RenderContext) => string
    renderH2?: (content: string, index: number, ctx: RenderContext) => string
    renderH3?: (content: string, h2Index: number, h3Index: number, ctx: RenderContext) => string
    renderH4?: (content: string, ctx: RenderContext) => string
    renderStrong?: (content: string, ctx: RenderContext) => string
    renderEm?: (content: string, ctx: RenderContext) => string
    renderInlineCode?: (text: string, ctx: RenderContext) => string
    renderCodeBlock?: (linesHtml: string, lang: string, ctx: RenderContext) => string
    renderList?: (items: string[], ordered: boolean, start: number, ctx: RenderContext) => string
    renderTable?: (
      headers: { html: string; align: string }[],
      rows: { html: string; align: string }[][],
      ctx: RenderContext
    ) => string
    renderLink?: (href: string, text: string, ctx: RenderContext) => string
    renderBlockquote?: (content: string, ctx: RenderContext) => string
    renderCallout?: (type: CalloutType, title: string, content: string, ctx: RenderContext) => string
    renderDivider?: (ctx: RenderContext) => string
    renderImage?: (href: string, text: string, ctx: RenderContext) => string
    renderEnding?: (ctx: RenderContext) => string
    renderTail?: (ctx: RenderContext) => string
  }
}

export interface RenderOptions {
  themeId: ThemeId
  motionId: MotionId
  decorModules?: DecorModules
  animated: boolean
  headingNumbering?: HeadingNumbering
  paletteId: string
  customColors: CustomColors
  fontSize: FontSizeOption
  meta: ArticleMeta
}

export interface ComplianceIssue {
  level: 'warning' | 'info'
  message: string
}

export interface RenderResult {
  html: string
  bgColor: string
  title: string
  issues: ComplianceIssue[]
  wordCount: number
  readingMinutes: number
}
