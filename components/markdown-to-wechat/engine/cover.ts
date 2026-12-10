import { resolveMotionColors } from './motions/helpers'
import { buildRenderContext } from './renderer'
import { DEFAULT_ARTICLE_META, DEFAULT_DECOR_MODULES, escapeHtml, getContrastTextColor, hexToRgba } from './tokens'
import { FontSizeOption, PaletteColors, RenderContext, RenderOptions, ThemeId } from './types'

export const COVER_LOGICAL_HEIGHT = 280
export const COVER_LEFT_WIDTH = 658
export const COVER_RIGHT_WIDTH = 280
export const COVER_TOTAL_WIDTH = COVER_LEFT_WIDTH + COVER_RIGHT_WIDTH // 938 (3.35:1)
export const COVER_EXPORT_SCALE = 3 // 2814 x 840

const LINE_BREAK_TOKEN = '__WEIZ_COVER_BR__'
const SYSTEM_SANS =
  "-apple-system,BlinkMacSystemFont,'PingFang SC','Hiragino Sans GB','Microsoft YaHei',sans-serif"
const MONO_FONT = "'SF Mono',Consolas,Monaco,'Courier New',monospace"
const SERIF_FONT = "'Noto Serif SC','Songti SC','STSong',Georgia,serif"

export function extractFallbackTitle(markdown: string, h1Title: string): string {
  const cleanH1 = h1Title.trim()
  if (cleanH1) return cleanH1

  const lines = markdown.split(/\r?\n/)
  for (const line of lines) {
    const cleaned = line
      .replace(/^#+\s*/, '')
      .replace(/^[>\-*+]\s*/, '')
      .replace(/[`*_~\[\]()!|]/g, '')
      .trim()
    if (cleaned) {
      return cleaned.length > 36 ? `${cleaned.slice(0, 36)}…` : cleaned
    }
  }
  return '公众号文章封面'
}

function clampFontSize(size: number, min = 12, max = 38): number {
  return Math.max(min, Math.min(max, Math.round(size)))
}

function formatMultilineHtml(text: string): string {
  return escapeHtml(text.trim() || '公众号文章封面').replace(/\r?\n/g, '<br/>')
}

function renderAirmailBar(accent: string, primary: string, height = 5): string {
  const stripe = `repeating-linear-gradient(-45deg, ${accent} 0px, ${accent} 10px, transparent 10px, transparent 18px, ${primary} 18px, ${primary} 28px, transparent 28px, transparent 36px)`
  return `<section style="height:${height}px;width:100%;background:${stripe};flex-shrink:0;"></section>`
}

function renderFilmSprocket(bgBar: string, holeColor: string, borderColor: string): string {
  const holes = Array.from({ length: 10 })
    .map(
      () =>
        `<span style="display:inline-block;width:10px;height:6px;border-radius:1.5px;background:${holeColor};opacity:0.85;"></span>`
    )
    .join('')
  return `<section style="background:${bgBar};padding:4px 10px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid ${borderColor};flex-shrink:0;">${holes}</section>`
}

function renderSquareTopDecor(colors: PaletteColors): string {
  const { primary, primaryMid, accent } = resolveMotionColors(colors)
  return `
    <section style="padding:0 12px;flex-shrink:0;">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 22" width="100%" style="display:block;width:100%;height:auto;">
        <path d="M8 11H22M15 4V18" stroke="${primaryMid}" stroke-width="1.2"/>
        <circle cx="15" cy="11" r="2.2" fill="${accent}"/>
        <rect x="20" y="5" width="4.5" height="2" fill="${primary}"/>
        <line x1="34" y1="11" x2="128" y2="11" stroke="${primaryMid}" stroke-width="1.2"/>
        <rect x="136" y="5" width="20" height="11" fill="${accent}" opacity="0.88"/>
        <rect x="164" y="5" width="20" height="11" fill="${primary}" opacity="0.85"/>
        <line x1="192" y1="11" x2="312" y2="11" stroke="${primaryMid}" stroke-width="1.2"/>
      </svg>
    </section>
  `.trim()
}

function renderSquareBottomDecor(ctx: RenderContext): string {
  const motionSvg = ctx.motion.renderBannerMotion(ctx.colors, false)
  return `<section style="padding:0 12px;flex-shrink:0;">${motionSvg}</section>`
}

/**
 * 左侧 2.35:1 封面：复用当前主题 renderBanner，并强制适配 658×280 满画布直角拼接
 */
export function renderWideCoverHtml(
  title: string,
  options: RenderOptions,
  fontDelta = 0
): string {
  const effectiveFontSize = clampFontSize(options.fontSize + 4 + fontDelta, 12, 34) as FontSizeOption
  const ctx = buildRenderContext({
    ...options,
    decorModules: DEFAULT_DECOR_MODULES,
    animated: false,
    fontSize: effectiveFontSize
  })

  const rawTitle = (title.trim() || '公众号文章封面').replace(/\r?\n/g, LINE_BREAK_TOKEN)
  const rawBannerHtml = ctx.theme.slots.renderBanner
    ? ctx.theme.slots.renderBanner(rawTitle, ctx)
    : `<section style="padding:24px;background:${ctx.colors.bg};"><p style="margin:0;font-size:${effectiveFontSize + 5}px;font-weight:800;color:${ctx.colors.heading};">${escapeHtml(rawTitle)}</p></section>`

  const bannerHtml = rawBannerHtml.split(LINE_BREAK_TOKEN).join('<br/>')
  const bodyFont = ctx.theme.bodyFontFamily || SYSTEM_SANS

  const wideCss = `
    .weiz-cover-wide {
      width: ${COVER_LEFT_WIDTH}px;
      height: ${COVER_LOGICAL_HEIGHT}px;
      overflow: hidden;
      background-color: ${ctx.colors.bg};
      font-family: ${bodyFont};
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    .weiz-cover-wide * {
      box-sizing: border-box;
    }
    .weiz-cover-wide > section {
      margin: 0 !important;
      width: 100% !important;
      height: 100% !important;
      border-radius: 0 !important;
      box-shadow: none !important;
      border-left: none !important;
      border-right: none !important;
      display: flex !important;
      flex-direction: column !important;
      justify-content: space-between !important;
      overflow: hidden !important;
    }
    .weiz-cover-wide[data-theme="editorial-journal"] > section {
      padding: 10px 14px 10px !important;
    }
    .weiz-cover-wide[data-theme="social-feed"] > section {
      border-top: none !important;
      border-bottom: none !important;
      padding: 12px 18px !important;
    }
    .weiz-cover-wide[data-theme="swimming-pool"] > section {
      border-top: none !important;
      border-bottom: none !important;
      padding: 12px 16px !important;
    }
    .weiz-cover-wide[data-theme="knowledge-card"] > section,
    .weiz-cover-wide[data-theme="travel-postcard"] > section,
    .weiz-cover-wide[data-theme="cyberpunk"] > section,
    .weiz-cover-wide[data-theme="hacker-terminal"] > section,
    .weiz-cover-wide[data-theme="ink-landscape"] > section,
    .weiz-cover-wide[data-theme="film-strip"] > section {
      border-top: none !important;
      border-bottom: none !important;
    }
    /* 2子元素结构：knowledge-card, swimming-pool */
    .weiz-cover-wide[data-theme="knowledge-card"] > section > section:nth-child(1),
    .weiz-cover-wide[data-theme="swimming-pool"] > section > section:nth-child(1) {
      flex: 1 1 auto !important;
      min-height: 0 !important;
      display: flex !important;
      flex-direction: column !important;
      justify-content: center !important;
      padding-top: 8px !important;
      padding-bottom: 6px !important;
    }
    .weiz-cover-wide[data-theme="knowledge-card"] > section > section:nth-child(2),
    .weiz-cover-wide[data-theme="swimming-pool"] > section > section:nth-child(2) {
      flex-shrink: 0 !important;
    }
    /* 3子元素结构：cyberpunk, hacker-terminal, editorial-journal, social-feed, travel-postcard */
    .weiz-cover-wide[data-theme="cyberpunk"] > section > section:nth-child(2),
    .weiz-cover-wide[data-theme="hacker-terminal"] > section > section:nth-child(2),
    .weiz-cover-wide[data-theme="editorial-journal"] > section > section:nth-child(2),
    .weiz-cover-wide[data-theme="social-feed"] > section > section:nth-child(2),
    .weiz-cover-wide[data-theme="travel-postcard"] > section > section:nth-child(2) {
      flex: 1 1 auto !important;
      min-height: 0 !important;
      display: flex !important;
      flex-direction: column !important;
      justify-content: center !important;
      padding-top: 6px !important;
      padding-bottom: 6px !important;
    }
    .weiz-cover-wide[data-theme="cyberpunk"] > section > section:nth-child(1),
    .weiz-cover-wide[data-theme="cyberpunk"] > section > section:nth-child(3),
    .weiz-cover-wide[data-theme="hacker-terminal"] > section > section:nth-child(1),
    .weiz-cover-wide[data-theme="hacker-terminal"] > section > section:nth-child(3),
    .weiz-cover-wide[data-theme="editorial-journal"] > section > section:nth-child(1),
    .weiz-cover-wide[data-theme="editorial-journal"] > section > section:nth-child(3),
    .weiz-cover-wide[data-theme="social-feed"] > section > section:nth-child(1),
    .weiz-cover-wide[data-theme="social-feed"] > section > section:nth-child(3),
    .weiz-cover-wide[data-theme="travel-postcard"] > section > section:nth-child(1),
    .weiz-cover-wide[data-theme="travel-postcard"] > section > section:nth-child(3) {
      flex-shrink: 0 !important;
    }
    /* 4子元素结构：film-strip */
    .weiz-cover-wide[data-theme="film-strip"] > section > section:nth-child(2) {
      flex: 1 1 auto !important;
      min-height: 0 !important;
      display: flex !important;
      flex-direction: column !important;
      justify-content: center !important;
      padding-top: 6px !important;
      padding-bottom: 6px !important;
    }
    .weiz-cover-wide[data-theme="film-strip"] > section > section:nth-child(1),
    .weiz-cover-wide[data-theme="film-strip"] > section > section:nth-child(3),
    .weiz-cover-wide[data-theme="film-strip"] > section > section:nth-child(4) {
      flex-shrink: 0 !important;
    }
    /* 水墨：第1个子元素是横向 flex（左墨条 + 内容区 + 右墨条） */
    .weiz-cover-wide[data-theme="ink-landscape"] > section > section:nth-child(1) {
      flex: 1 1 auto !important;
      min-height: 0 !important;
      display: flex !important;
      align-items: stretch !important;
    }
    .weiz-cover-wide[data-theme="ink-landscape"] > section > section:nth-child(1) > section:nth-child(2) {
      flex: 1 1 auto !important;
      display: flex !important;
      flex-direction: column !important;
      justify-content: center !important;
      padding-top: 6px !important;
      padding-bottom: 6px !important;
    }
    .weiz-cover-wide[data-theme="ink-landscape"] > section > section:nth-child(2) {
      flex-shrink: 0 !important;
    }
  `

  return `
    <section class="weiz-cover-wide" data-theme="${ctx.theme.id}">
      <style>${wideCss}</style>
      ${bannerHtml}
    </section>
  `.trim()
}

function resolveSquareFontSize(title: string, fontDelta: number): number {
  const charCount = title.replace(/\s+/g, '').length
  let base = 24
  if (charCount <= 8) base = 29
  else if (charCount <= 14) base = 25
  else if (charCount <= 22) base = 21
  else base = 18
  return clampFontSize(base + fontDelta, 14, 42)
}

function buildSquareBody(
  themeId: ThemeId,
  titleHtml: string,
  titleSize: number,
  ctx: RenderContext
): string {
  const { colors, theme, author, dateStr, meta } = ctx
  const authorLabel = author.trim() || DEFAULT_ARTICLE_META.author
  const category = meta.category.trim() || 'ARTICLE'
  const barText = getContrastTextColor(colors.headingDecor)

  switch (themeId) {
    case 'cyberpunk': {
      return `
        <section style="width:100%;height:100%;background:${colors.bg};display:flex;flex-direction:column;justify-content:space-between;overflow:hidden;">
          <section style="background:${colors.tableAccent};padding:8px 14px;border-bottom:1px solid ${colors.divider};display:flex;align-items:center;justify-content:space-between;flex-shrink:0;">
            <span style="font-size:9px;font-weight:800;color:${colors.headingDecor};font-family:${MONO_FONT};letter-spacing:1.1px;">CYBERLINK</span>
            <span style="font-size:9px;font-weight:800;color:${colors.strong};font-family:${MONO_FONT};">1:1</span>
          </section>
          <section style="flex:1;min-height:0;padding:6px 0 4px;display:flex;flex-direction:column;justify-content:space-between;">
            ${renderSquareTopDecor(colors)}
            <section style="flex:1;padding:4px 16px;display:flex;flex-direction:column;justify-content:center;text-align:center;">
              <p style="margin:0 0 6px;font-size:9px;font-weight:800;letter-spacing:2px;color:${colors.headingDecor};font-family:${MONO_FONT};text-transform:uppercase;">◈ ${escapeHtml(category)} ◈</p>
              <p style="margin:0;font-size:${titleSize}px;font-weight:900;color:${colors.heading};line-height:1.32;word-break:break-word;overflow-wrap:anywhere;">${titleHtml}</p>
            </section>
            ${renderSquareBottomDecor(ctx)}
          </section>
          <section style="background:${colors.tableAccent};border-top:1px solid ${colors.divider};padding:9px 16px;min-height:38px;display:flex;align-items:center;justify-content:space-between;flex-shrink:0;">
            <span style="font-size:10.5px;color:${colors.heading};font-family:${MONO_FONT};">ID // ${escapeHtml(authorLabel)}</span>
            <span style="width:8px;height:8px;background:${colors.strong};display:inline-block;"></span>
          </section>
        </section>
      `
    }

    case 'hacker-terminal': {
      return `
        <section style="width:100%;height:100%;background:${colors.bg};display:flex;flex-direction:column;justify-content:space-between;overflow:hidden;">
          <section style="background:${colors.tableAccent};padding:8px 14px;border-bottom:1px solid ${colors.divider};display:flex;align-items:center;justify-content:space-between;flex-shrink:0;">
            <section style="display:flex;align-items:center;gap:5px;">
              <span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#FF5F56;"></span>
              <span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#FFBD2E;"></span>
              <span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#27C93F;"></span>
            </section>
            <span style="font-size:9px;color:${theme.textMuted};font-family:${MONO_FONT};">zsh</span>
          </section>
          <section style="flex:1;min-height:0;padding:6px 0 4px;display:flex;flex-direction:column;justify-content:space-between;">
            ${renderSquareTopDecor(colors)}
            <section style="flex:1;padding:4px 16px;display:flex;flex-direction:column;justify-content:center;text-align:left;">
              <p style="margin:0 0 6px;font-size:10px;font-weight:700;letter-spacing:1.4px;color:${colors.headingDecor};font-family:${MONO_FONT};text-transform:uppercase;">&gt;_ ${escapeHtml(category)}</p>
              <p style="margin:0;font-size:${titleSize}px;font-weight:800;color:${colors.heading};line-height:1.33;word-break:break-word;overflow-wrap:anywhere;">${titleHtml}</p>
            </section>
            ${renderSquareBottomDecor(ctx)}
          </section>
          <section style="background:${colors.tableAccent};border-top:1px solid ${colors.divider};padding:9px 16px;min-height:38px;display:flex;align-items:center;justify-content:space-between;flex-shrink:0;">
            <span style="font-size:11px;color:${colors.heading};font-family:${MONO_FONT};">$ ${escapeHtml(authorLabel)}</span>
            ${dateStr ? `<span style="font-size:10px;color:${theme.textMuted};font-family:${MONO_FONT};">${escapeHtml(dateStr)}</span>` : ''}
          </section>
        </section>
      `
    }

    case 'film-strip': {
      const holeColor = hexToRgba(colors.heading, 0.7)
      return `
        <section style="width:100%;height:100%;background:${colors.bg};display:flex;flex-direction:column;justify-content:space-between;overflow:hidden;">
          ${renderFilmSprocket(colors.tableAccent, holeColor, colors.divider)}
          <section style="flex:1;min-height:0;padding:6px 0 4px;display:flex;flex-direction:column;justify-content:space-between;">
            ${renderSquareTopDecor(colors)}
            <section style="flex:1;padding:4px 16px;display:flex;flex-direction:column;justify-content:center;text-align:center;">
              <p style="margin:0 0 6px;font-size:9.5px;font-weight:700;letter-spacing:2px;color:${colors.headingDecor};font-family:${MONO_FONT};text-transform:uppercase;">SCENE · ${escapeHtml(category)}</p>
              <p style="margin:0;font-size:${titleSize}px;font-weight:800;color:${colors.heading};line-height:1.34;word-break:break-word;overflow-wrap:anywhere;">${titleHtml}</p>
            </section>
            ${renderSquareBottomDecor(ctx)}
          </section>
          ${renderFilmSprocket(colors.tableAccent, holeColor, colors.divider)}
          <section style="background:${colors.tableAccent};border-top:1px solid ${theme.borderColor};padding:9px 16px;min-height:38px;display:flex;align-items:center;justify-content:space-between;flex-shrink:0;">
            <span style="font-size:11px;color:${colors.heading};font-family:${MONO_FONT};">DIR. ${escapeHtml(authorLabel)}</span>
            ${dateStr ? `<span style="font-size:10px;color:${theme.textMuted};font-family:${MONO_FONT};">${escapeHtml(dateStr)}</span>` : ''}
          </section>
        </section>
      `
    }

    case 'travel-postcard': {
      return `
        <section style="width:100%;height:100%;background:${colors.tableAccent};display:flex;flex-direction:column;justify-content:space-between;overflow:hidden;">
          ${renderAirmailBar(colors.strong, colors.headingDecor, 5)}
          <section style="flex:1;min-height:0;padding:6px 0 4px;display:flex;flex-direction:column;justify-content:space-between;">
            ${renderSquareTopDecor(colors)}
            <section style="flex:1;padding:4px 16px;display:flex;flex-direction:column;justify-content:center;text-align:center;">
              <section style="margin-bottom:8px;">
                <span style="display:inline-block;border:1.5px dashed ${hexToRgba(colors.strong, 0.7)};padding:2px 8px;font-size:9px;font-weight:800;letter-spacing:1.8px;color:${colors.strong};text-transform:uppercase;">${escapeHtml(category)}</span>
              </section>
              <p style="margin:0;font-size:${titleSize}px;font-weight:800;color:${colors.heading};line-height:1.34;word-break:break-word;overflow-wrap:anywhere;">${titleHtml}</p>
            </section>
            ${renderSquareBottomDecor(ctx)}
          </section>
          <section style="background:${colors.headingDecor};padding:10px 16px;min-height:38px;display:flex;align-items:center;justify-content:space-between;border-top:1px dashed rgba(255,255,255,0.4);flex-shrink:0;">
            <span style="font-size:11px;color:${barText};font-weight:600;">FROM ${escapeHtml(authorLabel)}</span>
            ${dateStr ? `<span style="font-size:10.5px;color:${barText};opacity:0.88;">${escapeHtml(dateStr)}</span>` : ''}
          </section>
        </section>
      `
    }

    case 'editorial-journal': {
      return `
        <section style="width:100%;height:100%;background:${colors.bg};border-top:3px solid ${colors.heading};padding:10px 14px;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden;">
          <section style="display:flex;align-items:center;justify-content:space-between;padding-bottom:6px;border-bottom:1px solid ${theme.borderColor};flex-shrink:0;">
            <span style="font-size:9.5px;font-weight:800;letter-spacing:1.8px;color:${colors.heading};font-family:Georgia,serif;">JOURNAL</span>
            <span style="font-size:9.5px;font-weight:600;color:${theme.textMuted};">${escapeHtml(dateStr)}</span>
          </section>
          <section style="flex:1;min-height:0;padding:4px 0;display:flex;flex-direction:column;justify-content:space-between;">
            ${renderSquareTopDecor(colors)}
            <section style="flex:1;padding:4px 4px;display:flex;flex-direction:column;justify-content:center;text-align:center;">
              <p style="margin:0 0 6px;font-size:9.5px;font-weight:800;letter-spacing:2.4px;color:${colors.headingDecor};font-family:Georgia,serif;text-transform:uppercase;">${escapeHtml(category)}</p>
              <p style="margin:0;font-size:${titleSize}px;font-weight:900;color:${colors.heading};line-height:1.34;font-family:${SERIF_FONT};word-break:break-word;overflow-wrap:anywhere;">${titleHtml}</p>
            </section>
            ${renderSquareBottomDecor(ctx)}
          </section>
          <section style="padding-top:8px;border-top:1px solid ${theme.borderColor};display:flex;align-items:center;justify-content:space-between;flex-shrink:0;">
            <span style="font-size:11px;color:${theme.textMuted};font-family:Georgia,serif;">BY ${escapeHtml(authorLabel)}</span>
            <span style="width:14px;height:2px;background:${colors.headingDecor};display:inline-block;"></span>
          </section>
        </section>
      `
    }

    case 'ink-landscape': {
      return `
        <section style="width:100%;height:100%;background:${colors.bg};display:flex;flex-direction:column;justify-content:space-between;overflow:hidden;">
          <section style="flex:1;display:flex;align-items:stretch;min-height:0;">
            <section style="width:6px;flex-shrink:0;background:${colors.heading};"></section>
            <section style="flex:1;min-height:0;padding:8px 0 4px;display:flex;flex-direction:column;justify-content:space-between;">
              ${renderSquareTopDecor(colors)}
              <section style="flex:1;padding:4px 12px;display:flex;flex-direction:column;justify-content:center;text-align:center;">
                <p style="margin:0 0 6px;font-size:9.5px;font-weight:700;letter-spacing:2.6px;color:${colors.strong};text-transform:uppercase;">${escapeHtml(category)}</p>
                <p style="margin:0;font-size:${titleSize}px;font-weight:800;color:${colors.heading};line-height:1.38;font-family:${SERIF_FONT};word-break:break-word;overflow-wrap:anywhere;">${titleHtml}</p>
              </section>
              ${renderSquareBottomDecor(ctx)}
            </section>
            <section style="width:6px;flex-shrink:0;background:${colors.heading};"></section>
          </section>
          <section style="padding:10px 16px;min-height:38px;background:${colors.tableAccent};border-top:1px solid ${theme.borderColor};display:flex;align-items:center;justify-content:space-between;flex-shrink:0;">
            <span style="font-size:11px;color:${theme.textMuted};font-family:${SERIF_FONT};">${escapeHtml(authorLabel)}</span>
            ${dateStr ? `<span style="font-size:10.5px;color:${theme.textMuted};font-family:${SERIF_FONT};">${escapeHtml(dateStr)}</span>` : ''}
          </section>
        </section>
      `
    }

    case 'swimming-pool': {
      return `
        <section style="width:100%;height:100%;background:linear-gradient(155deg,${colors.bg} 0%,${colors.tableAccent} 100%);padding:8px 10px 10px;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden;">
          <section style="flex:1;min-height:0;display:flex;flex-direction:column;justify-content:space-between;">
            ${renderSquareTopDecor(colors)}
            <section style="flex:1;padding:4px 8px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;">
              <section style="display:inline-flex;align-items:center;gap:5px;margin-bottom:8px;padding:3px 10px;background:${hexToRgba(colors.blockquoteAccent, 0.2)};border-radius:16px 10px 14px 10px;">
                <span style="width:6px;height:6px;border-radius:50%;background:${colors.headingDecor};display:inline-block;"></span>
                <span style="font-size:9.5px;font-weight:800;letter-spacing:1.4px;color:${colors.headingDecor};text-transform:uppercase;">${escapeHtml(category)}</span>
              </section>
              <p style="margin:0;font-size:${titleSize}px;font-weight:900;color:${colors.heading};line-height:1.33;word-break:break-word;overflow-wrap:anywhere;">${titleHtml}</p>
            </section>
            ${renderSquareBottomDecor(ctx)}
          </section>
          <section style="padding:8px 12px;background:${hexToRgba(colors.inlineCodeBg, 0.65)};border-radius:12px 16px 10px 14px;display:flex;align-items:center;justify-content:space-between;flex-shrink:0;">
            <span style="font-size:11px;color:${theme.text};font-weight:600;">${escapeHtml(authorLabel)}</span>
            ${dateStr ? `<span style="font-size:10.5px;color:${theme.textMuted};">${escapeHtml(dateStr)}</span>` : ''}
          </section>
        </section>
      `
    }

    case 'social-feed': {
      const verifiedSvg = `<svg width="13" height="13" viewBox="0 0 24 24" fill="${colors.headingDecor}" style="display:inline-block;vertical-align:-2px;flex-shrink:0;"><path d="M22.25 12c0-1.43-.88-2.67-2.19-3.34.46-1.39.2-2.9-.81-3.91s-2.52-1.27-3.91-.81c-.66-1.31-1.91-2.19-3.34-2.19s-2.67.88-3.33 2.19c-1.4-.46-2.91-.2-3.92.81s-1.26 2.52-.8 3.91c-1.31.67-2.2 1.91-2.2 3.34s.89 2.67 2.2 3.34c-.46 1.39-.21 2.9.8 3.91s2.52 1.26 3.91.81c.67 1.31 1.91 2.19 3.34 2.19s2.68-.88 3.34-2.19c1.39.45 2.9.2 3.91-.81s1.27-2.52.81-3.91c1.31-.67 2.19-1.91 2.19-3.34zm-11.71 4.2L6.8 12.46l1.41-1.42 2.26 2.26 4.8-5.23 1.47 1.36-6.2 6.77z"/></svg>`
      return `
        <section style="width:100%;height:100%;background:${colors.bg};padding:12px 14px;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden;">
          <section style="display:flex;align-items:center;justify-content:space-between;flex-shrink:0;">
            <span style="font-size:12.5px;font-weight:800;color:${colors.heading};display:inline-flex;align-items:center;gap:4px;">
              <span>${escapeHtml(authorLabel)}</span>
              ${verifiedSvg}
            </span>
            <span style="font-size:10px;color:${theme.textMuted};">•••</span>
          </section>
          <section style="flex:1;min-height:0;padding:4px 0;display:flex;flex-direction:column;justify-content:space-between;">
            ${renderSquareTopDecor(colors)}
            <section style="flex:1;display:flex;flex-direction:column;justify-content:center;text-align:left;padding:4px 4px;">
              <p style="margin:0 0 5px;font-size:9.5px;font-weight:700;letter-spacing:1.2px;color:${colors.headingDecor};text-transform:uppercase;">${escapeHtml(category)}</p>
              <p style="margin:0;font-size:${titleSize}px;font-weight:800;color:${colors.heading};line-height:1.35;word-break:break-word;overflow-wrap:anywhere;">${titleHtml}</p>
            </section>
            ${renderSquareBottomDecor(ctx)}
          </section>
          <section style="padding-top:8px;border-top:1px solid ${theme.borderColor};display:flex;align-items:center;justify-content:space-between;flex-shrink:0;">
            <span style="font-size:10.5px;color:${theme.textMuted};">${escapeHtml(dateStr || 'Just now')}</span>
            <span style="font-size:10px;font-weight:600;color:${colors.headingDecor};"># ${escapeHtml(category.split(/[•·]/)[0].trim())}</span>
          </section>
        </section>
      `
    }

    case 'knowledge-card':
    default: {
      return `
        <section style="width:100%;height:100%;background:linear-gradient(135deg,${hexToRgba(colors.headingDecor, 0.06)} 0%,${colors.bg} 75%);display:flex;flex-direction:column;justify-content:space-between;overflow:hidden;">
          <section style="flex:1;min-height:0;padding:8px 0 4px;display:flex;flex-direction:column;justify-content:space-between;">
            ${renderSquareTopDecor(colors)}
            <section style="flex:1;padding:4px 16px;display:flex;flex-direction:column;justify-content:center;text-align:center;">
              <p style="margin:0 0 6px;font-size:9.5px;font-weight:800;letter-spacing:1.8px;color:${colors.headingDecor};text-transform:uppercase;">${escapeHtml(category)}</p>
              <p style="margin:0;font-size:${titleSize}px;font-weight:800;color:${colors.heading};line-height:1.34;letter-spacing:-0.3px;word-break:break-word;overflow-wrap:anywhere;">${titleHtml}</p>
            </section>
            ${renderSquareBottomDecor(ctx)}
          </section>
          <section style="background:${colors.headingDecor};padding:10px 16px;min-height:38px;display:flex;align-items:center;justify-content:space-between;flex-shrink:0;">
            <span style="font-size:12px;color:${barText};font-weight:600;">${escapeHtml(authorLabel)}${dateStr ? ` · ${escapeHtml(dateStr)}` : ''}</span>
          </section>
        </section>
      `
    }
  }
}

/**
 * 右侧 1:1 转发卡片：同主题紧凑方图（280×280 满画布直角）
 */
export function renderSquareCoverHtml(
  title: string,
  options: RenderOptions,
  fontDelta = 0
): string {
  const ctx = buildRenderContext({ ...options, decorModules: DEFAULT_DECOR_MODULES, animated: false })
  const effectiveTitle = title.trim() || '公众号文章封面'
  const titleHtml = formatMultilineHtml(effectiveTitle)
  const titleSize = resolveSquareFontSize(effectiveTitle, fontDelta)
  const bodyFont = ctx.theme.bodyFontFamily || SYSTEM_SANS

  const inner = buildSquareBody(ctx.theme.id, titleHtml, titleSize, ctx)

  return `
    <section class="weiz-cover-square" style="width:${COVER_RIGHT_WIDTH}px;height:${COVER_LOGICAL_HEIGHT}px;overflow:hidden;background-color:${ctx.colors.bg};font-family:${bodyFont};box-sizing:border-box;margin:0;padding:0;">
      <style>.weiz-cover-square * { box-sizing: border-box; }</style>
      ${inner}
    </section>
  `.trim()
}

/**
 * 3.35:1 完整拼接封面 HTML（938×280：左 658×280 + 右 280×280）
 */
export function renderCombinedCoverHtml(
  wideTitle: string,
  squareTitle: string,
  options: RenderOptions,
  wideFontDelta = 0,
  squareFontDelta = 0
): string {
  const leftHtml = renderWideCoverHtml(wideTitle, options, wideFontDelta)
  const rightHtml = renderSquareCoverHtml(squareTitle, options, squareFontDelta)

  return `
    <section style="width:${COVER_TOTAL_WIDTH}px;height:${COVER_LOGICAL_HEIGHT}px;display:flex;flex-direction:row;align-items:stretch;overflow:hidden;margin:0;padding:0;box-sizing:border-box;">
      ${leftHtml}
      ${rightHtml}
    </section>
  `.trim()
}

async function fetchImageAsDataUrl(src: string): Promise<string | null> {
  try {
    const res = await fetch(src, { mode: 'cors' })
    if (!res.ok) return null
    const blob = await res.blob()
    return await new Promise<string | null>((resolve) => {
      const reader = new FileReader()
      reader.onloadend = () => resolve(typeof reader.result === 'string' ? reader.result : null)
      reader.onerror = () => resolve(null)
      reader.readAsDataURL(blob)
    })
  } catch {
    return null
  }
}

async function inlineExternalImages(root: HTMLElement): Promise<void> {
  const images = Array.from(root.querySelectorAll('img'))
  await Promise.all(
    images.map(async (img) => {
      const src = img.getAttribute('src')?.trim() || ''
      if (!src) {
        img.remove()
        return
      }
      if (src.startsWith('data:')) return
      const dataUrl = await fetchImageAsDataUrl(src)
      if (dataUrl) {
        img.setAttribute('src', dataUrl)
      } else {
        img.remove()
      }
    })
  )
}

function loadSvgImage(svgString: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = () => reject(new Error('封面 SVG 光栅化失败'))
    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgString)}`
  })
}

/**
 * 将 938×280 拼接封面 HTML 导出为 3x 高清 PNG (2814×840)
 */
export async function exportCoverToPng(combinedHtml: string, filename = 'wechat-cover.png'): Promise<void> {
  const parser = new DOMParser()
  const doc = parser.parseFromString(combinedHtml, 'text/html')

  const wrapper = document.createElement('div')
  wrapper.setAttribute('xmlns', 'http://www.w3.org/1999/xhtml')
  wrapper.style.margin = '0'
  wrapper.style.padding = '0'
  wrapper.style.width = `${COVER_TOTAL_WIDTH}px`
  wrapper.style.height = `${COVER_LOGICAL_HEIGHT}px`
  wrapper.style.overflow = 'hidden'

  Array.from(doc.body.childNodes).forEach((node) => {
    wrapper.appendChild(document.importNode(node, true))
  })

  await inlineExternalImages(wrapper)

  const xhtml = new XMLSerializer()
    .serializeToString(wrapper)
    .replace(/&nbsp;/g, '&#160;')

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${COVER_TOTAL_WIDTH}" height="${COVER_LOGICAL_HEIGHT}" viewBox="0 0 ${COVER_TOTAL_WIDTH} ${COVER_LOGICAL_HEIGHT}"><foreignObject x="0" y="0" width="${COVER_TOTAL_WIDTH}" height="${COVER_LOGICAL_HEIGHT}">${xhtml}</foreignObject></svg>`

  const img = await loadSvgImage(svg)
  if (typeof img.decode === 'function') {
    await img.decode().catch(() => undefined)
  }

  const canvas = document.createElement('canvas')
  canvas.width = COVER_TOTAL_WIDTH * COVER_EXPORT_SCALE
  canvas.height = COVER_LOGICAL_HEIGHT * COVER_EXPORT_SCALE

  const ctx = canvas.getContext('2d')
  if (!ctx) {
    throw new Error('无法初始化 Canvas 上下文')
  }

  ctx.imageSmoothingEnabled = true
  ctx.imageSmoothingQuality = 'high'
  ctx.scale(COVER_EXPORT_SCALE, COVER_EXPORT_SCALE)
  ctx.drawImage(img, 0, 0, COVER_TOTAL_WIDTH, COVER_LOGICAL_HEIGHT)

  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'))
  if (!blob) {
    throw new Error('生成 PNG 图片失败')
  }

  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}
