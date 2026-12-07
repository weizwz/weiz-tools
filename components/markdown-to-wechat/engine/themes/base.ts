import { isPlaceholderImageSrc } from '../motions/helpers'
import { DEFAULT_ARTICLE_META, escapeHtml, getTypographyMetrics, hexToRgba } from '../tokens'
import { CalloutType, RenderContext } from '../types'

const CALLOUT_ICON_PATHS: Record<CalloutType, string> = {
  note: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
  tip: '<path d="M9 18h6M10 22h4M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14"/>',
  important: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M12 7v3M12 13h.01"/>',
  warning: '<path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><path d="M12 9v4M12 17h.01"/>',
  caution: '<polygon points="7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"/><path d="M12 8v4M12 16h.01"/>'
}

export const baseSlots = {
  renderH2(content: string, index: number, ctx: RenderContext): string {
    const { colors, fontSize, motion, animated, headingNumbering } = ctx
    const m = getTypographyMetrics(fontSize)
    const marginTop = index === 1 ? m.h2MarginTopFirst : m.h2MarginTop
    const num = String(index).padStart(2, '0')
    const badge = motion.renderSectionBadge(colors, animated, index)
    const railSvg = motion.renderSectionRail(colors, animated, index)
    const rail = railSvg ? `<section style="margin-top:2px;">${railSvg}</section>` : ''
    const prefix =
      headingNumbering === 'numeric'
        ? `<span style="font-size:${fontSize + 4}px;font-weight:900;color:${colors.headingDecor};font-family:Menlo,Monaco,Consolas,monospace;line-height:1;flex-shrink:0;">${num}</span>`
        : `<span style="width:4px;height:18px;border-radius:2px;background:${colors.headingDecor};flex-shrink:0;display:inline-block;"></span>`
    return `
      <section style="margin:${marginTop} 0 ${m.h2MarginBottom} 0;max-width:100%;overflow:hidden;box-sizing:border-box;">
        <section style="display:flex;align-items:center;gap:10px;">
          ${prefix}
          <h2 style="margin:0;font-size:${fontSize + 2}px;line-height:1.4;font-weight:800;color:${colors.heading};flex:0 1 auto;min-width:0;word-break:break-word;overflow-wrap:anywhere;">
            ${content}
          </h2>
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
        ? `<span style="flex-shrink:0;font-family:Menlo,Monaco,Consolas,monospace;font-size:${Math.max(12, fontSize - 1)}px;font-weight:700;color:${colors.headingDecor};">${h2Index}.${h3Index}</span>`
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
        <span style="width:2px;height:13px;border-radius:1px;background:${hexToRgba(colors.headingDecor, 0.55)};flex-shrink:0;display:inline-block;"></span>
        <h4 style="margin:0;font-size:${fontSize}px;line-height:1.45;font-weight:700;color:${colors.heading};flex:1;min-width:0;word-break:break-word;">${content}</h4>
      </section>
    `
  },

  renderStrong(content: string, ctx: RenderContext): string {
    return `<strong style="font-weight:700;color:${ctx.colors.strong};">${content}</strong>`
  },

  renderEm(content: string, ctx: RenderContext): string {
    return `<em style="font-style:italic;color:${ctx.theme.textMuted};">${content}</em>`
  },

  renderInlineCode(text: string, ctx: RenderContext): string {
    const { colors, fontSize } = ctx
    return `<span style="padding:2px 6px;margin:0 2px;border-radius:4px;background:${colors.inlineCodeBg};color:${colors.inlineCodeText};font-family:Menlo,Monaco,Consolas,monospace;font-size:${Math.max(12, fontSize - 2)}px;font-weight:600;">${escapeHtml(text)}</span>`
  },

  renderCodeBlock(linesHtml: string, lang: string, ctx: RenderContext): string {
    const { colors, motion, animated } = ctx
    const codeBadge = motion.renderCodeBadge(colors, animated)
    const macHeader = `<section style="display:flex;align-items:center;justify-content:space-between;padding:9px 14px;background:${hexToRgba(colors.headingDecor, 0.08)};border-bottom:1px solid ${hexToRgba(colors.headingDecor, 0.14)};">
      <section style="display:flex;align-items:center;">
        <span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:#FF5F56;margin-right:6px;"></span>
        <span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:#FFBD2E;margin-right:6px;"></span>
        <span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:#27C93F;margin-right:10px;"></span>
        <span style="font-size:11px;color:${hexToRgba(colors.inlineCodeText, 0.85)};font-family:Consolas,Monaco,monospace;letter-spacing:1px;">${escapeHtml(lang || 'code')}</span>
      </section>
      <section style="flex-shrink:0;">${codeBadge}</section>
    </section>`

    return `
      <section style="margin:18px 0;border-radius:8px;overflow:hidden;background:${colors.inlineCodeBg};border:1px solid ${hexToRgba(colors.headingDecor, 0.2)};box-shadow:0 4px 16px -8px ${hexToRgba(colors.inlineCodeText, 0.16)};">
        ${macHeader}
        <section style="padding:12px 14px;">${linesHtml}</section>
      </section>
    `
  },

  renderList(items: string[], ordered: boolean, start: number, ctx: RenderContext): string {
    const { theme, colors, fontSize } = ctx
    const m = getTypographyMetrics(fontSize)
    const listHtml = items
      .map((body, idx) => {
        const marker = ordered ? `${start + idx}.` : '•'
        return `
          <section style="display:flex;align-items:flex-start;margin:0 0 ${m.listItemMarginBottom} 0;line-height:${m.lineHeight};letter-spacing:${m.letterSpacing};color:${theme.text};font-size:${fontSize}px;">
            <span style="flex-shrink:0;min-width:18px;font-weight:700;color:${colors.listMarker};margin-right:4px;">${marker}</span>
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
    const borderCol = hexToRgba(colors.headingDecor, 0.22)
    const headerCells = headers
      .map(
        (cell) =>
          `<th style="padding:10px 12px;border:1px solid ${borderCol};background:${colors.tableAccent};color:${colors.heading};font-weight:700;text-align:${cell.align || 'left'};font-size:${fontSize - 1}px;">${cell.html}</th>`
      )
      .join('')
    const rowsHtml = rows
      .map((row, rIdx) => {
        const rowBg = rIdx % 2 === 1 ? hexToRgba(colors.tableAccent, 0.5) : 'transparent'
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

  renderLink(href: string, text: string, ctx: RenderContext): string {
    return `<a href="${escapeHtml(href)}" style="color:${ctx.colors.headingDecor};text-decoration:underline;word-break:break-all;">${text}</a>`
  },

  renderBlockquote(content: string, ctx: RenderContext): string {
    const { theme, colors, fontSize, motion, animated } = ctx
    const bg = hexToRgba(colors.blockquoteAccent, 0.06)
    const decor = motion.renderBlockquoteDecor(colors, animated)
    const decorHtml = decor
      ? `<section style="display:flex;justify-content:flex-start;margin-bottom:6px;line-height:0;"><section style="width:28px;">${decor}</section></section>`
      : ''
    return `
      <blockquote style="margin:14px 0;padding:12px 16px;border-left:4px solid ${colors.blockquoteAccent};background:${bg};border-radius:0 8px 8px 0;color:${theme.text};font-size:${Math.max(13, fontSize - 1)}px;line-height:1.65;">
        ${decorHtml}
        ${content}
      </blockquote>
    `
  },

  renderCallout(type: CalloutType, title: string, content: string, ctx: RenderContext): string {
    const { theme, colors, fontSize } = ctx
    const accent = type === 'important' || type === 'warning' || type === 'caution' ? colors.strong : colors.blockquoteAccent
    const bg = hexToRgba(accent, 0.06)
    const border = hexToRgba(accent, 0.22)
    const iconSvg = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="${accent}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:block;flex-shrink:0;">${CALLOUT_ICON_PATHS[type]}</svg>`
    return `<section style="margin:14px 0;padding:12px 16px;background:${bg};border:1px solid ${border};border-left:4px solid ${accent};border-radius:8px;color:${theme.text};font-size:${Math.max(13, fontSize - 1)}px;line-height:1.65;"><section style="display:flex;align-items:center;gap:6px;margin-bottom:${content ? '6px' : '0'};color:${accent};font-weight:700;font-size:${Math.max(13, fontSize - 1)}px;line-height:1.4;">${iconSvg}<span>${escapeHtml(title)}</span></section>${content}</section>`
  },

  renderDivider(ctx: RenderContext): string {
    return `<section style="margin:24px 0;">${ctx.motion.renderDivider(ctx.colors, ctx.animated)}</section>`
  },

  renderTail(ctx: RenderContext): string {
    return `<section style="margin:28px 0 6px;">${ctx.motion.renderTail(ctx.colors, ctx.animated)}</section>`
  },

  renderImage(href: string, text: string, ctx: RenderContext): string {
    const { theme, motion, colors, animated, fontSize } = ctx
    const m = getTypographyMetrics(fontSize)
    const placeholderHtml = motion.renderImagePlaceholder(text, '16:9', colors, animated)
    if (isPlaceholderImageSrc(href)) {
      return placeholderHtml
    }
    return `
      <figure data-placeholder="${escapeHtml(encodeURIComponent(placeholderHtml))}" style="margin:${m.imageMarginY} 0;text-align:center;">
        <section style="background:${colors.tableAccent};border-radius:12px;padding:6px;border:1px solid ${theme.borderColor};box-shadow:0 4px 12px -2px rgba(0,0,0,0.08);">
          <img src="${escapeHtml(href)}" alt="${escapeHtml(text)}" style="max-width:100%;height:auto;border-radius:6px;display:block;margin:0 auto;" />
        </section>
        ${text ? `<figcaption style="margin-top:8px;font-size:12px;color:${theme.textMuted};">— ${escapeHtml(text)}</figcaption>` : ''}
      </figure>
    `
  },

  renderEnding(ctx: RenderContext): string {
    const { meta, colors, theme, author, dateStr, motion, animated } = ctx
    const ending = meta.ending.trim()
    if (!ending) return ''
    const authorName = author.trim() || DEFAULT_ARTICLE_META.author
    const category = meta.category.trim() || DEFAULT_ARTICLE_META.category
    const avatar = meta.avatar.trim() || DEFAULT_ARTICLE_META.avatar
    const avatarHtml = avatar
      ? `<img src="${escapeHtml(avatar)}" alt="${escapeHtml(authorName)}" style="width:42px;height:42px;border-radius:50%;object-fit:cover;border:1px solid ${hexToRgba(colors.headingDecor, 0.35)};flex-shrink:0;" />`
      : ''
    const endingDecor = motion.renderEndingDecor(colors, animated)

    return `
      <section style="margin:28px 0 8px 0;padding:14px 16px;background:${colors.tableAccent};border:1px solid ${hexToRgba(colors.headingDecor, 0.22)};border-radius:12px;">
        <section style="display:flex;align-items:center;gap:12px;margin-bottom:8px;">
          ${avatarHtml}
          <section style="min-width:0;flex:1;">
            <p style="margin:0;font-size:13.5px;font-weight:800;color:${colors.heading};line-height:1.3;">${escapeHtml(authorName)}</p>
            <p style="margin:2px 0 0;font-size:11px;color:${theme.textMuted};line-height:1.2;">${escapeHtml(dateStr)}${category ? ` · ${escapeHtml(category)}` : ''}</p>
          </section>
          <section style="flex-shrink:0;">${endingDecor}</section>
        </section>
        <p style="margin:0;font-size:13px;line-height:1.75;color:${theme.text};">${escapeHtml(ending).replace(/\r?\n/g, '<br />')}</p>
      </section>
    `
  }
}
