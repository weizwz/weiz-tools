import { isPlaceholderImageSrc } from '../motions/helpers'
import {
  DEFAULT_ARTICLE_META,
  escapeHtml,
  formatEndingHtml,
  getTypographyMetrics,
  hexToRgba,
  resolveTagList
} from '../tokens'
import { LayoutTheme, RenderContext } from '../types'

const SERIF_FONT = "'Songti SC','Noto Serif SC',Georgia,'Times New Roman',serif"

export const editorialJournalTheme: LayoutTheme = {
  id: 'editorial-journal',
  name: '画报期刊',
  defaultPalette: {
    id: 'default',
    name: '默认',
    colors: {
      bg: '#FCFBF8',
      heading: '#1C1917',
      strong: '#9F1239',
      headingDecor: '#9F1239',
      divider: '#DDD6CC',
      listMarker: '#9F1239',
      tableAccent: '#F4F0E8',
      inlineCodeText: '#881337',
      inlineCodeBg: '#F4ECEE',
      blockquoteAccent: '#9F1239'
    }
  },
  text: '#292524',
  textMuted: '#78716C',
  borderColor: '#E5DFD5',
  codeBorder: '#DDD6CC',
  bodyFontFamily: SERIF_FONT,
  paragraphStyle: {
    letterSpacing: '0.3px'
  },
  slots: {
    renderBanner(title: string, ctx: RenderContext): string {
      const { colors, fontSize, author, theme, dateStr, meta } = ctx
      const authorLabel = author.trim() || DEFAULT_ARTICLE_META.author
      const category = meta.category.trim() || 'EDITORIAL'
      const avatar = meta.avatar.trim() || DEFAULT_ARTICLE_META.avatar
      const avatarHtml = avatar
        ? `<img src="${escapeHtml(avatar)}" alt="${escapeHtml(authorLabel)}" style="width:20px;height:20px;border-radius:50%;object-fit:cover;border:1px solid ${hexToRgba(colors.headingDecor, 0.3)};flex-shrink:0;" />`
        : ''
      const tagsHtml = resolveTagList(meta.tags)
        .map(
          (t) =>
            `<span style="background:${colors.tableAccent};color:${colors.headingDecor};padding:2px 7px;border-radius:0;font-size:10px;font-weight:700;border:1px solid ${colors.divider};">${escapeHtml(t)}</span>`
        )
        .join('')

      const titleCore = `
        <section style="text-align:center;">
          <p style="font-size:10px;font-weight:800;letter-spacing:2.8px;color:${colors.headingDecor};margin:0 0 8px;text-transform:uppercase;font-family:Georgia,serif;">${escapeHtml(category)}</p>
          <p style="font-size:${fontSize + 5}px;font-weight:900;color:${colors.heading};margin:0;line-height:1.42;font-family:${SERIF_FONT};">
            ${escapeHtml(title)}
          </p>
        </section>
      `
      const bannerFrame = ctx.motion.renderBannerFrame(titleCore, colors, ctx.animated)

      return `
        <section style="margin:4px 0 26px;background:${colors.bg};border-top:3px solid ${colors.heading};border-bottom:2px solid ${colors.heading};padding:12px 4px 14px;max-width:100%;overflow:hidden;box-sizing:border-box;">
          <section style="display:flex;align-items:center;justify-content:space-between;padding:0 4px 10px;margin-bottom:12px;border-bottom:1px solid ${theme.borderColor};">
            <span style="font-size:10px;font-weight:800;letter-spacing:2px;color:${colors.heading};font-family:Georgia,serif;">JOURNAL · ISSUE</span>
            <span style="font-size:10px;font-weight:600;color:${theme.textMuted};letter-spacing:1px;">${escapeHtml(dateStr)}</span>
          </section>
          ${bannerFrame}
          <section style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-top:12px;padding:10px 4px 0;border-top:1px solid ${theme.borderColor};">
            <section style="display:flex;gap:5px;flex-wrap:wrap;">${tagsHtml}</section>
            <section style="display:flex;align-items:center;gap:6px;">
              ${avatarHtml}
              <span style="font-size:12px;color:${theme.textMuted};letter-spacing:0.4px;font-family:Georgia,serif;">BY ${escapeHtml(authorLabel)}</span>
            </section>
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
              ? `<span style="font-family:Georgia,serif;font-size:12px;font-weight:800;color:${colors.headingDecor};margin-right:10px;">P.${num}</span>`
              : `<span style="display:inline-block;width:6px;height:6px;background:${colors.headingDecor};margin-right:8px;vertical-align:middle;"></span>`
          return `
            <p style="margin:0 0 8px 0;padding-bottom:6px;border-bottom:1px dotted ${theme.borderColor};font-size:13px;line-height:1.55;color:${theme.text};">
              ${prefix}<span>${escapeHtml(text)}</span>
            </p>
          `
        })
        .join('')

      const tocDecor = `<section style="width:72px;flex-shrink:0;">${ctx.motion.renderTocDecor(colors, ctx.animated)}</section>`

      return `
        <section style="margin:0 0 24px 0;padding:14px 16px;border-top:2px solid ${colors.headingDecor};border-bottom:1px solid ${colors.divider};background:${colors.tableAccent};">
          <section style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px;">
            <p style="margin:0;font-size:11px;font-weight:800;letter-spacing:1.8px;color:${colors.headingDecor};text-transform:uppercase;font-family:Georgia,serif;">CONTENTS · 本期目录</p>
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
      const eyebrow = `<span style="font-family:Georgia,serif;font-size:11px;font-weight:800;letter-spacing:2.2px;color:${colors.headingDecor};text-transform:uppercase;flex-shrink:0;">CHAPTER ${num}</span>`

      if (headingNumbering !== 'numeric') {
        const bookIcon = `<span style="display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="display:block;"><path d="M5 4.5C5 3.67 5.67 3 6.5 3H18.5C19.05 3 19.5 3.45 19.5 4V17.5H7C5.9 17.5 5 18.4 5 19.5V4.5Z" fill="${colors.tableAccent}" stroke="${colors.headingDecor}" stroke-width="1.8" stroke-linejoin="round"/><path d="M5 19.5C5 20.33 5.67 21 6.5 21H19.5V17.5" stroke="${colors.headingDecor}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><line x1="8.5" y1="3.5" x2="8.5" y2="17.5" stroke="${colors.headingDecor}" stroke-width="1.4"/><line x1="11.5" y1="8" x2="16" y2="8" stroke="${colors.headingDecor}" stroke-width="1.6" stroke-linecap="round"/><line x1="11.5" y1="11.5" x2="15" y2="11.5" stroke="${colors.headingDecor}" stroke-width="1.4" stroke-linecap="round" opacity="0.7"/></svg></span>`
        return `
        <section style="margin:${marginTop} 0 ${m.h2MarginBottom} 0;padding:8px 0 6px;border-top:1.5px solid ${colors.heading};max-width:100%;overflow:hidden;box-sizing:border-box;">
          <section style="display:flex;align-items:center;gap:9px;">
            ${bookIcon}
            <h2 style="margin:0;font-size:${fontSize + 3}px;font-weight:900;color:${colors.heading};line-height:1.38;font-family:${SERIF_FONT};flex:0 1 auto;min-width:0;word-break:break-word;overflow-wrap:anywhere;">${content}</h2>
            ${badge ? `<section style="flex:1;min-width:52px;display:flex;align-items:center;">${badge}</section>` : ''}
          </section>
          ${rail}
        </section>
      `
      }

      return `
        <section style="margin:${marginTop} 0 ${m.h2MarginBottom} 0;padding:8px 0 6px;border-top:1.5px solid ${colors.heading};max-width:100%;overflow:hidden;box-sizing:border-box;">
          <section style="display:flex;align-items:center;gap:10px;margin-bottom:4px;">
            ${eyebrow}
            ${badge ? `<section style="flex:1;min-width:52px;display:flex;align-items:center;">${badge}</section>` : ''}
          </section>
          <h2 style="margin:0;font-size:${fontSize + 3}px;font-weight:900;color:${colors.heading};line-height:1.38;font-family:${SERIF_FONT};word-break:break-word;overflow-wrap:anywhere;">${content}</h2>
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
          ? `<span style="flex-shrink:0;font-family:Georgia,serif;font-style:italic;font-size:${fontSize}px;font-weight:700;color:${colors.headingDecor};">${h2Index}.${h3Index}</span>`
          : markerSvg
            ? `<span style="flex-shrink:0;display:inline-flex;align-items:center;">${markerSvg}</span>`
            : `<span style="width:5px;height:5px;border-radius:50%;background:${colors.headingDecor};flex-shrink:0;display:inline-block;"></span>`
      return `
        <section style="margin:${m.h3MarginTop} 0 ${m.h3MarginBottom} 0;padding-bottom:4px;border-bottom:1px solid ${colors.divider};display:flex;align-items:center;gap:8px;max-width:100%;">
          ${prefix}
          <h3 style="margin:0;font-size:${fontSize + 1}px;line-height:1.45;font-weight:800;color:${colors.heading};font-family:${SERIF_FONT};flex:1;min-width:0;word-break:break-word;">${content}</h3>
        </section>
      `
    },

    renderH4(content: string, ctx: RenderContext): string {
      const { colors, fontSize } = ctx
      const m = getTypographyMetrics(fontSize)
      return `
        <section style="margin:${m.h4MarginTop} 0 ${m.h4MarginBottom} 0;display:flex;align-items:center;gap:7px;max-width:100%;">
          <span style="font-size:10px;font-weight:800;letter-spacing:1.5px;color:${colors.headingDecor};font-family:Georgia,serif;flex-shrink:0;">NOTE</span>
          <h4 style="margin:0;font-size:${fontSize}px;font-weight:700;color:${colors.heading};font-family:${SERIF_FONT};line-height:1.45;flex:1;min-width:0;word-break:break-word;">${content}</h4>
        </section>
      `
    },

    renderStrong(content: string, ctx: RenderContext): string {
      return `<strong style="font-weight:700;color:${ctx.colors.strong};">${content}</strong>`
    },

    renderInlineCode(text: string, ctx: RenderContext): string {
      const { colors, fontSize } = ctx
      return `<span style="padding:1px 5px;margin:0 2px;border-radius:2px;background:${colors.inlineCodeBg};color:${colors.inlineCodeText};font-family:Menlo,Monaco,Consolas,monospace;font-size:${Math.max(12, fontSize - 2)}px;font-weight:600;">${escapeHtml(text)}</span>`
    },

    renderCodeBlock(linesHtml: string, lang: string, ctx: RenderContext): string {
      const { colors, motion, animated } = ctx
      const codeBadge = motion.renderCodeBadge(colors, animated)
      return `
        <section style="margin:18px 0;border-top:2px solid ${colors.heading};border-bottom:2px solid ${colors.heading};background:${colors.inlineCodeBg};">
          <section style="display:flex;align-items:center;justify-content:space-between;padding:7px 14px;background:${colors.tableAccent};border-bottom:1px solid ${colors.divider};">
            <span style="font-size:10.5px;font-weight:800;letter-spacing:1.6px;color:${colors.headingDecor};font-family:Georgia,serif;text-transform:uppercase;">LISTING · ${escapeHtml(lang || 'TEXT')}</span>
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
            ? `<span style="flex-shrink:0;min-width:20px;font-family:Georgia,serif;font-weight:800;color:${colors.listMarker};margin-right:6px;">${start + idx}.</span>`
            : `<span style="flex-shrink:0;min-width:14px;color:${colors.listMarker};font-size:11px;margin-top:3px;margin-right:6px;">◆</span>`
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
      const headerCells = headers
        .map(
          (cell) =>
            `<th style="padding:9px 12px;border:none;border-top:2px solid ${colors.heading};border-bottom:1px solid ${colors.heading};color:${colors.heading};font-family:${SERIF_FONT};font-weight:800;text-align:${cell.align || 'left'};font-size:${fontSize - 1}px;">${cell.html}</th>`
        )
        .join('')
      const rowsHtml = rows
        .map((row, rIdx) => {
          const isLast = rIdx === rows.length - 1
          const borderBottom = isLast ? `2px solid ${colors.heading}` : `1px solid ${colors.divider}`
          const cells = row
            .map(
              (cell) =>
                `<td style="padding:9px 12px;border:none;border-bottom:${borderBottom};color:${theme.text};text-align:${cell.align || 'left'};font-size:${fontSize - 1}px;">${cell.html}</td>`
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
        <blockquote style="margin:16px 0;padding:12px 16px;border-top:1.5px solid ${colors.blockquoteAccent};border-bottom:1.5px solid ${colors.blockquoteAccent};background:${colors.tableAccent};color:${theme.text};font-size:${Math.max(13, fontSize - 1)}px;line-height:1.72;font-family:${SERIF_FONT};">
          ${decorHtml}
          ${content}
        </blockquote>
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
          <section style="background:${colors.tableAccent};border:1px solid ${colors.divider};padding:8px;">
            <img src="${escapeHtml(href)}" alt="${escapeHtml(text)}" style="max-width:100%;height:auto;display:block;margin:0 auto;" />
          </section>
          ${text ? `<figcaption style="margin-top:8px;font-size:12px;color:${theme.textMuted};font-style:italic;font-family:${SERIF_FONT};">${escapeHtml(text)}</figcaption>` : ''}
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
        ? `<img src="${escapeHtml(avatar)}" alt="${escapeHtml(authorName)}" style="width:34px;height:34px;border-radius:50%;object-fit:cover;border:1px solid ${hexToRgba(colors.headingDecor, 0.35)};flex-shrink:0;" />`
        : ''
      const endingDecor = motion.renderEndingDecor(colors, animated)
      const bodyHtml = formatEndingHtml(ending, authorName, colors.strong)

      return `
        <section style="margin:30px 0 8px 0;padding:16px 14px;background:${colors.tableAccent};border-top:2px solid ${colors.heading};border-bottom:1px solid ${colors.divider};">
          <section style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;">
            <span style="font-size:10px;font-weight:800;letter-spacing:2.2px;color:${colors.headingDecor};font-family:Georgia,serif;">EDITOR'S NOTE · 编者按</span>
            <section style="flex-shrink:0;">${endingDecor}</section>
          </section>
          <p style="margin:0 0 12px 0;font-size:13.5px;line-height:1.85;color:${theme.text};font-family:${SERIF_FONT};">${bodyHtml}</p>
          <section style="display:flex;align-items:center;justify-content:flex-end;gap:8px;padding-top:8px;border-top:1px dotted ${colors.divider};">
            ${avatarHtml}
            <span style="font-size:12px;font-weight:700;color:${colors.heading};font-family:Georgia,serif;">BY ${escapeHtml(authorName)}${dateStr ? ` · ${escapeHtml(dateStr)}` : ''}</span>
          </section>
        </section>
      `
    }
  }
}
