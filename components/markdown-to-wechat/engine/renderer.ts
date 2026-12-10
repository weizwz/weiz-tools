import { Marked, Renderer, Tokens } from 'marked'
import hljs from 'highlight.js'
import { getMotionById } from './motions'
import { getThemeById } from './themes'
import { baseSlots } from './themes/base'
import { DEFAULT_DECOR_MODULES, getTypographyMetrics, hexToRgba, isDarkHex, resolvePaletteColors } from './tokens'
import { CalloutType, ComplianceIssue, DecorModules, MotionPreset, PaletteColors, RenderContext, RenderOptions, RenderResult } from './types'

const CALLOUT_DEFAULT_TITLES: Record<CalloutType, string> = {
  note: '提示',
  tip: '建议',
  important: '重要',
  warning: '警告',
  caution: '危险'
}

function compactBlockquoteHtml(html: string): string {
  return html
    .replace(/margin:0 0 [^;]+;/g, 'margin:0 0 6px 0;')
    .replace(/line-height:[^;]+;/g, 'line-height:1.65;')
    .replace(/(<p style="[^"]*margin:0 0 )6px( 0;[^"]*">)(?![\s\S]*<p )/i, '$10$2')
}

function buildHljsInlineColors(colors: PaletteColors, isDark: boolean): Record<string, string> {
  if (isDark) {
    return {
      'hljs-comment': `color:${hexToRgba(colors.heading, 0.52)};font-style:italic;`,
      'hljs-quote': `color:${hexToRgba(colors.heading, 0.52)};font-style:italic;`,
      'hljs-keyword': `color:${colors.strong};font-weight:600;`,
      'hljs-selector-tag': `color:${colors.strong};font-weight:600;`,
      'hljs-literal': 'color:#f472b6;',
      'hljs-number': 'color:#fb923c;',
      'hljs-string': 'color:#4ade80;',
      'hljs-regexp': 'color:#4ade80;',
      'hljs-title': `color:${colors.headingDecor};font-weight:600;`,
      'hljs-section': `color:${colors.headingDecor};font-weight:600;`,
      'hljs-function': `color:${colors.headingDecor};`,
      'hljs-built_in': `color:${colors.inlineCodeText};`,
      'hljs-type': `color:${colors.inlineCodeText};`,
      'hljs-attr': 'color:#fbbf24;',
      'hljs-attribute': 'color:#fbbf24;',
      'hljs-variable': 'color:#f87171;',
      'hljs-params': `color:${colors.heading};`,
      'hljs-meta': `color:${hexToRgba(colors.heading, 0.72)};`,
      'hljs-tag': `color:${hexToRgba(colors.heading, 0.72)};`,
      'hljs-name': 'color:#f472b6;',
      'hljs-punctuation': `color:${hexToRgba(colors.heading, 0.72)};`
    }
  }

  return {
    'hljs-comment': `color:${hexToRgba(colors.heading, 0.5)};font-style:italic;`,
    'hljs-quote': `color:${hexToRgba(colors.heading, 0.5)};font-style:italic;`,
    'hljs-keyword': `color:${colors.strong};font-weight:600;`,
    'hljs-selector-tag': `color:${colors.strong};font-weight:600;`,
    'hljs-literal': 'color:#be185d;',
    'hljs-number': 'color:#c2410c;',
    'hljs-string': 'color:#15803d;',
    'hljs-regexp': 'color:#15803d;',
    'hljs-title': `color:${colors.headingDecor};font-weight:600;`,
    'hljs-section': `color:${colors.headingDecor};font-weight:600;`,
    'hljs-function': `color:${colors.headingDecor};`,
    'hljs-built_in': `color:${colors.inlineCodeText};`,
    'hljs-type': `color:${colors.inlineCodeText};`,
    'hljs-attr': 'color:#b45309;',
    'hljs-attribute': 'color:#b45309;',
    'hljs-variable': 'color:#dc2626;',
    'hljs-params': `color:${colors.heading};`,
    'hljs-meta': `color:${hexToRgba(colors.heading, 0.65)};`,
    'hljs-tag': `color:${hexToRgba(colors.heading, 0.65)};`,
    'hljs-name': 'color:#be185d;',
    'hljs-punctuation': `color:${hexToRgba(colors.heading, 0.65)};`
  }
}

function inlineHighlightHtml(html: string, colors: PaletteColors, isDark: boolean): string {
  const colorMap = buildHljsInlineColors(colors, isDark)
  return html.replace(/<span class="([^"]+)">/g, (_, classNames: string) => {
    const styles = classNames
      .split(/\s+/)
      .map((cls) => colorMap[cls] || '')
      .filter(Boolean)
      .join('')
    return styles ? `<span style="${styles}">` : '<span>'
  })
}

function wrapMotionByModules(motion: MotionPreset, modules: DecorModules): MotionPreset {
  return {
    ...motion,
    ...(modules.banner
      ? {}
      : {
          renderBannerMotion: () => '',
          renderBannerFrame: (innerHtml) => innerHtml
        }),
    ...(modules.toc ? {} : { renderTocDecor: () => '' }),
    ...(modules.heading
      ? {}
      : {
          renderSectionBadge: () => '',
          renderSectionRail: () => '',
          renderH3Marker: () => ''
        }),
    ...(modules.blockDecor
      ? {}
      : {
          renderBlockquoteDecor: () => '',
          renderCodeBadge: () => ''
        }),
    ...(modules.divider
      ? {}
      : {
          renderDivider: (colors) => `<section style="height:1px;background:${hexToRgba(colors.divider, 0.5)};margin:0;"></section>`
        }),
    ...(modules.tail
      ? {}
      : {
          renderEndingDecor: () => '',
          renderTail: () => ''
        })
  }
}

export function buildRenderContext(options: RenderOptions): RenderContext {
  const rawTheme = getThemeById(options.themeId)
  const rawMotion = getMotionById(options.motionId)
  const decorModules: DecorModules = { ...DEFAULT_DECOR_MODULES, ...(options.decorModules || {}) }
  const animated = options.animated !== false
  const motion = wrapMotionByModules(rawMotion, decorModules)
  const colors = resolvePaletteColors(rawTheme, options.paletteId, options.customColors)
  const bgDark = isDarkHex(colors.bg)
  const defaultBgDark = isDarkHex(rawTheme.defaultPalette.colors.bg)
  const textDark = isDarkHex(rawTheme.text)
  const theme =
    bgDark !== defaultBgDark || bgDark === textDark
      ? {
          ...rawTheme,
          text: bgDark ? '#E4E4E7' : '#27272A',
          textMuted: bgDark ? '#A1A1AA' : '#64748B',
          borderColor: colors.divider,
          codeBorder: colors.divider
        }
      : rawTheme
  const { meta } = options
  const dateStr = meta.date.trim()

  return {
    theme,
    motion,
    decorModules,
    animated,
    headingNumbering: options.headingNumbering || 'numeric',
    colors,
    isDarkBg: bgDark,
    fontSize: options.fontSize,
    author: meta.author,
    dateStr,
    meta
  }
}

function renderCenteredH2(content: string, index: number, ctx: RenderContext): string {
  const { colors, fontSize, headingNumbering, theme } = ctx
  const m = getTypographyMetrics(fontSize)
  const marginTop = index === 1 ? m.h2MarginTopFirst : m.h2MarginTop
  const fontFamily = theme.headingFontFamily ? `font-family:${theme.headingFontFamily};` : ''
  const numHtml =
    headingNumbering === 'numeric'
      ? `<span style="margin-right:8px;font-size:${fontSize + 2}px;font-weight:800;color:${colors.headingDecor};font-family:Menlo,Monaco,Consolas,monospace;">${String(index).padStart(2, '0')}</span>`
      : ''
  return `
    <section style="margin:${marginTop} 0 ${m.h2MarginBottom} 0;text-align:center;max-width:100%;box-sizing:border-box;">
      <h2 style="margin:0;display:inline-block;font-size:${fontSize + 2}px;line-height:1.4;font-weight:800;color:${colors.heading};${fontFamily}word-break:break-word;overflow-wrap:anywhere;">
        ${numHtml}${content}
      </h2>
    </section>
  `
}

export function renderWechatArticle(markdown: string, options: RenderOptions): RenderResult {
  const ctx = buildRenderContext(options)
  const { theme, colors, meta } = ctx

  const slots = { ...baseSlots, ...theme.slots }
  const issues: ComplianceIssue[] = []
  const h2Headings: string[] = []
  let firstH1: string | null = null
  let externalLinkCount = 0
  let localImageCount = 0
  let h2Index = 0
  let h3Index = 0

  const marked = new Marked({ gfm: true, breaks: true })
  const tokens = marked.lexer(markdown)

  const filteredTokens = tokens.filter((token) => {
    if (token.type === 'heading') {
      const headingToken = token as Tokens.Heading
      if (headingToken.depth === 1 && firstH1 === null) {
        firstH1 = headingToken.text
        return false
      }
      if (headingToken.depth === 2) {
        h2Headings.push(headingToken.text)
      }
    }
    return true
  })

  if (/<script[\s>]/i.test(markdown) || /<iframe[\s>]/i.test(markdown)) {
    issues.push({ level: 'warning', message: '检测到 script/iframe 标签，微信编辑器将自动过滤' })
  }

  const avatarSrc = meta.avatar.trim()
  if (avatarSrc && /^(data:|blob:)/i.test(avatarSrc)) {
    issues.push({
      level: 'warning',
      message: '头像使用了本地/Base64 图片，粘贴到公众号时微信无法抓取，请改用公网 https:// 图片链接'
    })
  }

  const renderer = new Renderer()
  const baseFont = options.fontSize

  renderer.heading = function ({ tokens: innerTokens, depth }: Tokens.Heading) {
    const content = this.parser.parseInline(innerTokens)
    if (depth === 1) {
      return `<h1 style="margin:24px 0 14px 0;font-size:${baseFont + 5}px;line-height:1.4;font-weight:800;color:${colors.heading};">${content}</h1>`
    }
    if (depth === 2) {
      h2Index++
      h3Index = 0
      return ctx.decorModules.heading ? slots.renderH2(content, h2Index, ctx) : renderCenteredH2(content, h2Index, ctx)
    }
    if (depth === 3) {
      h3Index++
      return slots.renderH3(content, h2Index, h3Index, ctx)
    }
    return slots.renderH4(content, ctx)
  }

  const metrics = getTypographyMetrics(baseFont)
  const pStyle = theme.paragraphStyle || {}
  const pMarginBottom = pStyle.marginBottom || metrics.paragraphMarginBottom
  const pLineHeight = pStyle.lineHeight || metrics.lineHeight
  const pLetterSpacing = pStyle.letterSpacing || metrics.letterSpacing
  const pTextAlign = pStyle.textAlign || 'justify'
  const bodyFont = theme.bodyFontFamily || "-apple-system,BlinkMacSystemFont,'PingFang SC','Hiragino Sans GB','Microsoft YaHei',sans-serif"

  renderer.paragraph = function ({ tokens: innerTokens }: Tokens.Paragraph) {
    const nonEmptyTokens = innerTokens.filter((t) => !(t.type === 'text' && !t.text.trim()))
    if (nonEmptyTokens.length === 1 && nonEmptyTokens[0].type === 'image') {
      return this.parser.parseInline(nonEmptyTokens)
    }
    const content = this.parser.parseInline(innerTokens)
    return `<p style="margin:0 0 ${pMarginBottom} 0;font-size:${baseFont}px;line-height:${pLineHeight};color:${theme.text};letter-spacing:${pLetterSpacing};text-align:${pTextAlign};">${content}</p>`
  }

  renderer.strong = function ({ tokens: innerTokens }: Tokens.Strong) {
    return slots.renderStrong(this.parser.parseInline(innerTokens), ctx)
  }

  renderer.em = function ({ tokens: innerTokens }: Tokens.Em) {
    const content = this.parser.parseInline(innerTokens)
    return slots.renderEm(content, ctx)
  }

  renderer.blockquote = function ({ tokens: innerTokens }: Tokens.Blockquote) {
    const raw = this.parser.parse(innerTokens).trim()
    const calloutMatch = raw.match(
      /^<p([^>]*)>\s*\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\](?:[ \t]*([^\n<]*))?(?:<br\s*\/?>|\n)?([\s\S]*?)<\/p>([\s\S]*)$/i
    )
    if (calloutMatch) {
      const type = calloutMatch[2].toLowerCase() as CalloutType
      const title = calloutMatch[3]?.trim() || CALLOUT_DEFAULT_TITLES[type]
      const firstBody = calloutMatch[4]?.trim()
      const restHtml = calloutMatch[5]?.trim() || ''
      const bodyRaw = `${firstBody ? `<p${calloutMatch[1]}>${firstBody}</p>` : ''}${restHtml}`
      return slots.renderCallout(type, title, compactBlockquoteHtml(bodyRaw), ctx)
    }

    return slots.renderBlockquote(compactBlockquoteHtml(raw), ctx)
  }

  renderer.codespan = ({ text }: Tokens.Codespan) => slots.renderInlineCode(text, ctx)

  renderer.code = ({ text, lang }: Tokens.Code) => {
    const language = lang && hljs.getLanguage(lang) ? lang : ''
    const highlighted = language ? hljs.highlight(text, { language }).value : hljs.highlightAuto(text).value
    const inlined = inlineHighlightHtml(highlighted, colors, isDarkHex(colors.inlineCodeBg))

    const linesHtml = inlined
      .split('\n')
      .map((line) => {
        const safeLine = line.replace(/^ +/g, (spaces) => '　'.repeat(Math.ceil(spaces.length / 2))) || '&nbsp;'
        return `<p style="margin:0;font-family:'SF Mono',Consolas,Monaco,monospace;font-size:12.5px;line-height:1.6;color:${colors.heading};word-break:break-all;">${safeLine}</p>`
      })
      .join('')

    return slots.renderCodeBlock(linesHtml, lang || '', ctx)
  }

  renderer.list = function (token: Tokens.List) {
    const start = typeof token.start === 'number' ? token.start : 1
    const items = token.items.map((item) => this.parser.parse(item.tokens).replace(/^<p[^>]*>([\s\S]*?)<\/p>\s*$/i, '$1'))
    return slots.renderList(items, Boolean(token.ordered), start, ctx)
  }

  renderer.table = function (token: Tokens.Table) {
    const headers = token.header.map((cell) => ({
      html: this.parser.parseInline(cell.tokens),
      align: cell.align || 'left'
    }))
    const rows = token.rows.map((row) =>
      row.map((cell) => ({
        html: this.parser.parseInline(cell.tokens),
        align: cell.align || 'left'
      }))
    )
    return slots.renderTable(headers, rows, ctx)
  }

  renderer.link = function ({ href, tokens: innerTokens }: Tokens.Link) {
    const text = this.parser.parseInline(innerTokens)
    if (/^https?:\/\//i.test(href) && !href.includes('mp.weixin.qq.com')) {
      externalLinkCount++
    }
    return slots.renderLink(href, text, ctx)
  }

  renderer.image = ({ href, text }: Tokens.Image) => {
    if (/^(data:|blob:)/i.test(href.trim())) {
      localImageCount++
    }
    return slots.renderImage(href, text || '', ctx)
  }

  renderer.hr = () => slots.renderDivider(ctx)

  const bodyHtml = marked.parser(filteredTokens, { renderer })

  if (localImageCount > 0) {
    issues.push({
      level: 'warning',
      message: `正文包含 ${localImageCount} 张本地/Base64 图片，粘贴到公众号时微信无法抓取，请改用公网 https:// 图片链接`
    })
  }

  if (externalLinkCount > 0) {
    issues.push({
      level: 'info',
      message: `包含 ${externalLinkCount} 个外链，公众号正文外链可能无法直接点击`
    })
  }

  const bannerHtml = ctx.decorModules.banner && firstH1 && theme.slots.renderBanner ? theme.slots.renderBanner(firstH1, ctx) : ''
  const tocHtml = ctx.decorModules.toc && h2Headings.length >= 2 && theme.slots.renderToc ? theme.slots.renderToc(h2Headings, ctx) : ''

  const endingHtml = ctx.decorModules.tail ? slots.renderEnding(ctx) : ''
  const tailHtml = ctx.decorModules.tail ? slots.renderTail(ctx) : ''

  const fullHtml = `
    <section id="wechat-article-root" style="background-color:${colors.bg};font-family:${bodyFont};word-wrap:break-word;max-width:100%;overflow:hidden;box-sizing:border-box;">
      ${bannerHtml}
      ${tocHtml}
      ${bodyHtml}
      ${endingHtml}
      ${tailHtml}
    </section>
  `.trim()

  const plainText = markdown.replace(/[#>*`~\-\[\]()!|]/g, '').trim()
  const wordCount = plainText.length
  const readingMinutes = Math.max(1, Math.ceil(wordCount / 400))

  return {
    html: fullHtml,
    bgColor: colors.bg,
    title: firstH1 || '',
    issues,
    wordCount,
    readingMinutes
  }
}
