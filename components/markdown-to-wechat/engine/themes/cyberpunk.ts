import { isPlaceholderImageSrc } from '../motions/helpers'
import {
  DEFAULT_ARTICLE_META,
  escapeHtml,
  formatEndingHtml,
  getContrastTextColor,
  getTypographyMetrics,
  hexToRgba,
  resolveTagList
} from '../tokens'
import { LayoutTheme, RenderContext } from '../types'

const HUD_MONO_FONT = 'Menlo,Monaco,Consolas,monospace'

export const cyberpunkTheme: LayoutTheme = {
  id: 'cyberpunk',
  name: '赛博朋克',
  defaultPalette: {
    id: 'default',
    name: '默认',
    colors: {
      bg: '#0B0914',
      heading: '#F8FAFC',
      strong: '#FF2A85',
      headingDecor: '#00F0FF',
      divider: '#2E2356',
      listMarker: '#00F0FF',
      tableAccent: '#151029',
      inlineCodeText: '#00F0FF',
      inlineCodeBg: '#1D1538',
      blockquoteAccent: '#FF2A85'
    }
  },
  text: '#E2E8F0',
  textMuted: '#94A3B8',
  borderColor: '#2E2356',
  codeBorder: '#3B2D6E',
  slots: {
    renderBanner(title: string, ctx: RenderContext): string {
      const { colors, fontSize, author, dateStr, meta } = ctx
      const authorLabel = author.trim() || DEFAULT_ARTICLE_META.author
      const category = meta.category.trim() || 'NIGHT CITY // LOG'
      const avatar = meta.avatar.trim() || DEFAULT_ARTICLE_META.avatar
      const avatarHtml = avatar
        ? `<img src="${escapeHtml(avatar)}" alt="${escapeHtml(authorLabel)}" style="width:20px;height:20px;border-radius:4px;object-fit:cover;border:1px solid ${colors.headingDecor};flex-shrink:0;" />`
        : ''
      const badges = resolveTagList(meta.tags)
        .map(
          (t) =>
            `<span style="background:${hexToRgba(colors.strong, 0.16)};color:${colors.strong};padding:2px 7px;border-radius:3px;font-size:9px;font-weight:700;font-family:${HUD_MONO_FONT};border:1px solid ${hexToRgba(colors.strong, 0.45)};">+${escapeHtml(t)}</span>`
        )
        .join('')

      const titleCore = `
        <section style="text-align:center;">
          <p style="font-size:10px;font-weight:800;letter-spacing:2.4px;color:${colors.headingDecor};margin:0 0 8px;text-transform:uppercase;font-family:${HUD_MONO_FONT};">◈ ${escapeHtml(category)} ◈</p>
          <p style="font-size:${fontSize + 5}px;font-weight:900;color:${colors.heading};margin:0;line-height:1.4;">
            ${escapeHtml(title)}
          </p>
        </section>
      `
      const bannerFrame = ctx.motion.renderBannerFrame(titleCore, colors, ctx.animated)

      return `
        <section style="margin:0 0 24px 0;background:${colors.bg};border:1.5px solid ${colors.headingDecor};border-radius:8px;overflow:hidden;box-shadow:0 0 18px -6px ${hexToRgba(colors.headingDecor, 0.45)};max-width:100%;box-sizing:border-box;">
          <section style="background:${colors.tableAccent};padding:8px 14px;border-bottom:1px solid ${colors.divider};display:flex;align-items:center;justify-content:space-between;">
            <span style="font-size:10px;font-weight:800;color:${colors.headingDecor};font-family:${HUD_MONO_FONT};letter-spacing:1.2px;">CYBERLINK // 2077</span>
            <span style="font-size:10px;font-weight:800;color:${colors.strong};font-family:${HUD_MONO_FONT};">SYNC 100%</span>
          </section>
          <section style="padding:14px 14px 10px;">
            ${bannerFrame}
          </section>
          <section style="background:${colors.tableAccent};border-top:1px solid ${colors.divider};padding:9px 16px;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <section style="display:flex;align-items:center;gap:7px;">
              ${avatarHtml}
              <p style="font-size:11.5px;color:${colors.heading};margin:0;font-family:${HUD_MONO_FONT};">ID // ${escapeHtml(authorLabel)}${dateStr ? ` · ${escapeHtml(dateStr)}` : ''}</p>
            </section>
            <section style="display:flex;gap:5px;flex-wrap:wrap;">${badges}</section>
          </section>
        </section>
      `
    },

    renderToc(headings: string[], ctx: RenderContext): string {
      const { colors, theme, headingNumbering } = ctx
      const rows = headings
        .map((text, idx) => {
          const num = String(idx + 1).padStart(2, '0')
          const prefix =
            headingNumbering === 'numeric'
              ? `<span style="color:${colors.strong};font-weight:800;margin-right:8px;">[SYS ${num}]</span>`
              : `<span style="color:${colors.headingDecor};font-weight:800;margin-right:8px;">//</span>`
          return `
            <p style="margin:0 0 6px 0;font-size:12.5px;line-height:1.6;color:${theme.text};font-family:${HUD_MONO_FONT};">
              ${prefix}<span>${escapeHtml(text)}</span>
            </p>
          `
        })
        .join('')

      const tocDecor = `<section style="width:70px;flex-shrink:0;">${ctx.motion.renderTocDecor(colors, ctx.animated)}</section>`

      return `
        <section style="margin:0 0 24px 0;padding:14px 16px;background:${colors.tableAccent};border:1px solid ${colors.divider};border-left:4px solid ${colors.strong};border-radius:8px;">
          <section style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:8px;padding-bottom:6px;border-bottom:1px solid ${colors.divider};">
            <p style="margin:0;font-size:10px;font-weight:800;letter-spacing:1.6px;color:${colors.headingDecor};font-family:${HUD_MONO_FONT};">DATASHARD · 神经目录</p>
            ${tocDecor}
          </section>
          ${rows}
        </section>
      `
    },

    renderH2(content: string, index: number, ctx: RenderContext): string {
      const { colors, fontSize, motion, animated, headingNumbering } = ctx
      const m = getTypographyMetrics(fontSize)
      const num = String(index).padStart(2, '0')
      const marginTop = index === 1 ? m.h2MarginTopFirst : m.h2MarginTop
      const badge = motion.renderSectionBadge(colors, animated, index)
      const railSvg = motion.renderSectionRail(colors, animated, index)
      const rail = railSvg ? `<section style="margin-top:4px;">${railSvg}</section>` : ''
      const nodeText = getContrastTextColor(colors.headingDecor)
      const prefix =
        headingNumbering === 'numeric'
          ? `<span style="background:${colors.headingDecor};color:${nodeText};font-family:${HUD_MONO_FONT};font-size:11px;font-weight:900;padding:3px 8px;border-radius:3px;flex-shrink:0;">NODE.${num}</span>`
          : `<span style="font-family:${HUD_MONO_FONT};font-size:14px;font-weight:900;color:${colors.strong};flex-shrink:0;">//</span>`

      return `
        <section style="margin:${marginTop} 0 ${m.h2MarginBottom} 0;padding:9px 12px;background:${colors.tableAccent};border-top:1px solid ${colors.divider};border-bottom:1px solid ${colors.divider};border-left:4px solid ${colors.strong};border-right:2px solid ${colors.headingDecor};border-radius:4px;max-width:100%;overflow:hidden;box-sizing:border-box;">
          <section style="display:flex;align-items:center;gap:10px;">
            ${prefix}
            <h2 style="margin:0;font-size:${fontSize + 2}px;font-weight:800;color:${colors.heading};line-height:1.38;flex:0 1 auto;min-width:0;word-break:break-word;overflow-wrap:anywhere;">${content}</h2>
            ${badge ? `<section style="flex:1;min-width:52px;display:flex;align-items:center;">${badge}</section>` : ''}
          </section>
          ${rail}
        </section>
      `
    },

    renderH3(content: string, h2Index: number, h3Index: number, ctx: RenderContext): string {
      const { colors, fontSize, motion, animated, headingNumbering } = ctx
      const m = getTypographyMetrics(fontSize)
      const markerSvg = motion.renderH3Marker(colors, animated)
      const prefix =
        headingNumbering === 'numeric' && h2Index > 0
          ? `<span style="flex-shrink:0;font-family:${HUD_MONO_FONT};font-size:${Math.max(11, fontSize - 2)}px;font-weight:800;color:${colors.strong};">// ${h2Index}.${h3Index}</span>`
          : markerSvg
            ? `<span style="flex-shrink:0;display:inline-flex;align-items:center;">${markerSvg}</span>`
            : `<span style="width:5px;height:5px;border-radius:50%;background:${colors.headingDecor};flex-shrink:0;display:inline-block;"></span>`
      return `
        <section style="margin:${m.h3MarginTop} 0 ${m.h3MarginBottom} 0;display:flex;align-items:center;gap:8px;max-width:100%;">
          ${prefix}
          <h3 style="margin:0;font-size:${fontSize + 1}px;line-height:1.45;font-weight:700;color:${colors.heading};flex:1;min-width:0;word-break:break-word;">${content}</h3>
        </section>
      `
    },

    renderH4(content: string, ctx: RenderContext): string {
      const { colors, fontSize } = ctx
      const m = getTypographyMetrics(fontSize)
      return `
        <section style="margin:${m.h4MarginTop} 0 ${m.h4MarginBottom} 0;display:flex;align-items:center;gap:7px;max-width:100%;">
          <span style="padding:1px 6px;border:1px solid ${hexToRgba(colors.headingDecor, 0.5)};border-radius:2px;font-family:${HUD_MONO_FONT};font-size:${Math.max(10, fontSize - 3)}px;font-weight:800;color:${colors.headingDecor};flex-shrink:0;">SYS</span>
          <h4 style="margin:0;font-size:${fontSize}px;font-weight:700;color:${colors.heading};line-height:1.45;flex:1;min-width:0;word-break:break-word;">${content}</h4>
        </section>
      `
    },

    renderStrong(content: string, ctx: RenderContext): string {
      return `<strong style="font-weight:700;color:${ctx.colors.strong};">${content}</strong>`
    },

    renderInlineCode(text: string, ctx: RenderContext): string {
      const { colors, fontSize } = ctx
      return `<span style="padding:1px 6px;margin:0 2px;border-radius:2px;background:${colors.inlineCodeBg};color:${colors.inlineCodeText};font-family:${HUD_MONO_FONT};font-size:${Math.max(12, fontSize - 2)}px;font-weight:600;">${escapeHtml(text)}</span>`
    },

    renderCodeBlock(linesHtml: string, lang: string, ctx: RenderContext): string {
      const { colors, motion, animated } = ctx
      const codeBadge = motion.renderCodeBadge(colors, animated)
      return `
        <section style="margin:18px 0;border-radius:6px;overflow:hidden;background:${colors.inlineCodeBg};border:1px solid ${hexToRgba(colors.headingDecor, 0.45)};box-shadow:0 0 12px -6px ${hexToRgba(colors.headingDecor, 0.35)};">
          <section style="display:flex;align-items:center;justify-content:space-between;padding:8px 14px;background:${colors.tableAccent};border-bottom:1px solid ${colors.divider};">
            <span style="font-size:10.5px;font-weight:800;color:${colors.headingDecor};font-family:${HUD_MONO_FONT};letter-spacing:1px;">// PAYLOAD :: ${escapeHtml(lang || 'RAW')}</span>
            <section style="flex-shrink:0;">${codeBadge}</section>
          </section>
          <section style="padding:12px 14px;">${linesHtml}</section>
        </section>
      `
    },

    renderList(items: string[], ordered: boolean, start: number, ctx: RenderContext): string {
      const { theme, colors, fontSize } = ctx
      const m = getTypographyMetrics(fontSize)
      const listHtml = items
        .map((body, idx) => {
          const marker = ordered
            ? `<span style="flex-shrink:0;min-width:26px;font-family:${HUD_MONO_FONT};font-size:11.5px;font-weight:800;color:${colors.strong};margin-right:4px;">[${String(start + idx).padStart(2, '0')}]</span>`
            : `<span style="flex-shrink:0;min-width:14px;font-family:${HUD_MONO_FONT};font-weight:900;color:${colors.listMarker};margin-right:6px;">»</span>`
          return `
            <section style="display:flex;align-items:flex-start;margin:0 0 ${m.listItemMarginBottom} 0;line-height:${m.lineHeight};letter-spacing:${m.letterSpacing};color:${theme.text};font-size:${fontSize}px;">
              ${marker}
              <section style="flex:1;min-width:0;">${body}</section>
            </section>
          `
        })
        .join('')
      return `<section style="margin:0 0 ${m.listBlockMarginBottom} 0;">${listHtml}</section>`
    },

    renderTable(
      headers: { html: string; align: string }[],
      rows: { html: string; align: string }[][],
      ctx: RenderContext
    ): string {
      const { theme, colors, fontSize } = ctx
      const borderCol = hexToRgba(colors.headingDecor, 0.3)
      const headerCells = headers
        .map(
          (cell) =>
            `<th style="padding:9px 12px;border:1px solid ${borderCol};background:${colors.tableAccent};color:${colors.headingDecor};font-family:${HUD_MONO_FONT};font-weight:800;text-align:${cell.align || 'left'};font-size:${fontSize - 1}px;">${cell.html}</th>`
        )
        .join('')
      const rowsHtml = rows
        .map((row, rIdx) => {
          const rowBg = rIdx % 2 === 1 ? hexToRgba(colors.tableAccent, 0.6) : 'transparent'
          const cells = row
            .map(
              (cell) =>
                `<td style="padding:9px 12px;border:1px solid ${borderCol};background:${rowBg};color:${theme.text};text-align:${cell.align || 'left'};font-size:${fontSize - 1}px;">${cell.html}</td>`
            )
            .join('')
          return `<tr>${cells}</tr>`
        })
        .join('')

      return `<section style="margin:18px 0;overflow-x:auto;"><table style="width:100%;margin:0;border-collapse:collapse;border-spacing:0;"><thead><tr>${headerCells}</tr></thead><tbody>${rowsHtml}</tbody></table></section>`
    },

    renderBlockquote(content: string, ctx: RenderContext): string {
      const { theme, colors, fontSize, motion, animated } = ctx
      const decor = motion.renderBlockquoteDecor(colors, animated)
      const decorHtml = decor
        ? `<section style="display:flex;justify-content:flex-start;margin-bottom:6px;line-height:0;"><section style="width:28px;">${decor}</section></section>`
        : ''
      return `
        <section style="margin:14px 0;padding:12px 16px;background:${colors.tableAccent};border:1px solid ${colors.divider};border-left:4px solid ${colors.blockquoteAccent};border-right:2px solid ${hexToRgba(colors.headingDecor, 0.45)};border-radius:6px;color:${theme.text};font-size:${Math.max(13, fontSize - 1)}px;line-height:1.65;">
          ${decorHtml}
          ${content}
        </section>
      `
    },

    renderImage(href: string, text: string, ctx: RenderContext): string {
      const { theme, colors, motion, animated, fontSize } = ctx
      const m = getTypographyMetrics(fontSize)
      const placeholderHtml = motion.renderImagePlaceholder(text, '16:9', colors, animated)
      if (isPlaceholderImageSrc(href)) {
        return placeholderHtml
      }
      return `
        <figure data-placeholder="${escapeHtml(encodeURIComponent(placeholderHtml))}" style="margin:${m.imageMarginY} 0;text-align:center;">
          <section style="background:${colors.tableAccent};border-radius:6px;padding:6px;border:1px solid ${hexToRgba(colors.headingDecor, 0.45)};">
            <img src="${escapeHtml(href)}" alt="${escapeHtml(text)}" style="max-width:100%;height:auto;border-radius:4px;display:block;margin:0 auto;" />
          </section>
          ${text ? `<figcaption style="margin-top:8px;font-size:12px;color:${theme.textMuted};font-family:${HUD_MONO_FONT};">[IMG] ${escapeHtml(text)}</figcaption>` : ''}
        </figure>
      `
    },

    renderEnding(ctx: RenderContext): string {
      const { meta, colors, theme, author, dateStr, motion, animated } = ctx
      const ending = meta.ending.trim()
      if (!ending) return ''
      const authorName = author.trim() || DEFAULT_ARTICLE_META.author
      const avatar = meta.avatar.trim() || DEFAULT_ARTICLE_META.avatar
      const avatarHtml = avatar
        ? `<img src="${escapeHtml(avatar)}" alt="${escapeHtml(authorName)}" style="width:38px;height:38px;border-radius:4px;object-fit:cover;border:1.5px solid ${colors.headingDecor};flex-shrink:0;" />`
        : ''
      const endingDecor = motion.renderEndingDecor(colors, animated)
      const bodyHtml = formatEndingHtml(ending, authorName, colors.strong)

      return `
        <section style="margin:28px 0 8px 0;background:${colors.tableAccent};border:1px solid ${hexToRgba(colors.headingDecor, 0.5)};border-top:3px solid ${colors.strong};border-radius:8px;overflow:hidden;box-shadow:0 0 14px -6px ${hexToRgba(colors.headingDecor, 0.35)};">
          <section style="padding:8px 14px;border-bottom:1px solid ${colors.divider};display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <span style="font-size:10px;font-weight:800;letter-spacing:1.6px;color:${colors.headingDecor};font-family:${HUD_MONO_FONT};">NETRUNNER // 作者档案</span>
            <section style="flex-shrink:0;">${endingDecor}</section>
          </section>
          <section style="padding:14px 16px;">
            <section style="display:flex;align-items:center;gap:10px;margin-bottom:10px;">
              ${avatarHtml}
              <section style="min-width:0;flex:1;">
                <p style="margin:0;font-size:13.5px;font-weight:800;color:${colors.heading};font-family:${HUD_MONO_FONT};">${escapeHtml(authorName)}</p>
                <p style="margin:2px 0 0;font-size:11px;color:${theme.textMuted};font-family:${HUD_MONO_FONT};">${escapeHtml(dateStr || 'ONLINE')}</p>
              </section>
            </section>
            <p style="margin:0;font-size:13px;line-height:1.75;color:${theme.text};">${bodyHtml}</p>
          </section>
        </section>
      `
    }
  }
}
