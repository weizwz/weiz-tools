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

const FILM_MONO_FONT = 'Menlo,Monaco,Consolas,monospace'

function renderSprocketRow(stripBg: string, holeBg: string, borderCol: string, count = 14): string {
  const holes = Array.from({ length: count })
    .map(
      () =>
        `<span style="width:10px;height:6px;border-radius:1.5px;background:${holeBg};border:1px solid ${hexToRgba(borderCol, 0.7)};display:inline-block;"></span>`
    )
    .join('')
  return `<section style="background:${stripBg};padding:5px 10px;display:flex;align-items:center;justify-content:space-between;gap:4px;">${holes}</section>`
}

export const filmStripTheme: LayoutTheme = {
  id: 'film-strip',
  name: '电影胶片',
  defaultPalette: {
    id: 'default',
    name: '默认',
    colors: {
      bg: '#161514',
      heading: '#F3EFE6',
      strong: '#E5A93C',
      headingDecor: '#E5A93C',
      divider: '#33302C',
      listMarker: '#E5A93C',
      tableAccent: '#211F1D',
      inlineCodeText: '#F2C166',
      inlineCodeBg: '#2A2622',
      blockquoteAccent: '#E5A93C'
    }
  },
  text: '#D6D1C7',
  textMuted: '#8F897E',
  borderColor: '#38342F',
  codeBorder: '#47423B',
  slots: {
    renderBanner(title: string, ctx: RenderContext): string {
      const { colors, fontSize, author, theme, dateStr, meta } = ctx
      const authorLabel = author.trim() || DEFAULT_ARTICLE_META.author
      const category = meta.category.trim() || '35MM FILM'
      const avatar = meta.avatar.trim() || DEFAULT_ARTICLE_META.avatar
      const holeColor = hexToRgba(colors.heading, 0.7)
      const tagBg = hexToRgba(colors.headingDecor, 0.14)
      const tagBorder = hexToRgba(colors.headingDecor, 0.36)
      const avatarHtml = avatar
        ? `<img src="${escapeHtml(avatar)}" alt="${escapeHtml(authorLabel)}" style="width:20px;height:20px;border-radius:2px;object-fit:cover;border:1px solid ${tagBorder};flex-shrink:0;" />`
        : ''
      const badges = resolveTagList(meta.tags)
        .map(
          (t) =>
            `<span style="background:${tagBg};color:${colors.headingDecor};padding:2px 7px;border-radius:2px;font-size:9px;font-weight:600;font-family:${FILM_MONO_FONT};border:1px solid ${tagBorder};">${escapeHtml(t)}</span>`
        )
        .join('')

      const titleCore = `
        <section style="text-align:center;">
          <p style="font-size:10px;font-weight:700;letter-spacing:2.4px;color:${colors.headingDecor};margin:0 0 8px;text-transform:uppercase;font-family:${FILM_MONO_FONT};">SCENE · ${escapeHtml(category)}</p>
          <p style="font-size:${fontSize + 5}px;font-weight:800;color:${colors.heading};margin:0;line-height:1.42;">
            ${escapeHtml(title)}
          </p>
        </section>
      `
      const bannerFrame = ctx.motion.renderBannerFrame(titleCore, colors, ctx.animated)

      return `
        <section style="margin:0 0 24px 0;background:${colors.bg};border:1.5px solid ${theme.borderColor};border-radius:4px;overflow:hidden;max-width:100%;box-sizing:border-box;">
          ${renderSprocketRow(colors.tableAccent, holeColor, colors.bg)}
          <section style="padding:14px 14px 10px;">
            ${bannerFrame}
          </section>
          ${renderSprocketRow(colors.tableAccent, holeColor, colors.bg)}
          <section style="background:${colors.tableAccent};border-top:1px solid ${theme.borderColor};padding:9px 16px;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <section style="display:flex;align-items:center;gap:7px;">
              ${avatarHtml}
              <p style="font-size:11.5px;color:${colors.heading};margin:0;font-family:${FILM_MONO_FONT};">DIR. ${escapeHtml(authorLabel)}${dateStr ? ` · ${escapeHtml(dateStr)}` : ''}</p>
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
              ? `<span style="font-family:${FILM_MONO_FONT};font-size:10px;font-weight:800;color:${colors.headingDecor};margin-right:8px;">TAKE ${num}</span>`
              : `<span style="display:inline-block;width:6px;height:6px;background:${colors.headingDecor};margin-right:8px;vertical-align:middle;"></span>`
          return `
            <p style="margin:0 0 7px 0;font-size:13px;line-height:1.55;color:${theme.text};">
              ${prefix}<span>${escapeHtml(text)}</span>
            </p>
          `
        })
        .join('')

      const tocDecor = `<section style="width:70px;flex-shrink:0;">${ctx.motion.renderTocDecor(colors, ctx.animated)}</section>`
      const clapperStripes = Array.from({ length: 8 })
        .map(
          (_, idx) =>
            `<span style="flex:1;height:4px;background:${idx % 2 === 0 ? colors.headingDecor : colors.divider};"></span>`
        )
        .join('')

      return `
        <section style="margin:0 0 24px 0;background:${colors.tableAccent};border:1.5px solid ${theme.borderColor};border-radius:4px;overflow:hidden;">
          <section style="display:flex;gap:3px;">${clapperStripes}</section>
          <section style="padding:8px 16px;border-bottom:1px solid ${theme.borderColor};display:flex;align-items:center;justify-content:space-between;gap:10px;">
            <p style="margin:0;font-size:10px;font-weight:800;letter-spacing:1.8px;color:${colors.heading};font-family:${FILM_MONO_FONT};">CLAPPERBOARD · 场次目录</p>
            ${tocDecor}
          </section>
          <section style="padding:12px 16px;">${rows}</section>
        </section>
      `
    },

    renderH2(content: string, index: number, ctx: RenderContext): string {
      const { colors, fontSize, motion, animated, headingNumbering, theme } = ctx
      const m = getTypographyMetrics(fontSize)
      const num = String(index).padStart(2, '0')
      const marginTop = index === 1 ? m.h2MarginTopFirst : m.h2MarginTop
      const badge = motion.renderSectionBadge(colors, animated, index)
      const railSvg = motion.renderSectionRail(colors, animated, index)
      const rail = railSvg ? `<section style="margin-top:4px;">${railSvg}</section>` : ''
      const frameText = getContrastTextColor(colors.headingDecor)
      const prefix =
        headingNumbering === 'numeric'
          ? `<span style="background:${colors.headingDecor};color:${frameText};font-family:${FILM_MONO_FONT};font-size:11px;font-weight:800;padding:3px 8px;border-radius:2px;flex-shrink:0;">SCENE ${num}</span>`
          : `<span style="display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="display:block;"><rect x="3" y="10" width="18" height="10.5" rx="2" fill="${hexToRgba(colors.headingDecor, 0.16)}" stroke="${colors.headingDecor}" stroke-width="1.8"/><line x1="6.5" y1="14" x2="17.5" y2="14" stroke="${colors.headingDecor}" stroke-width="1.4" stroke-linecap="round" opacity="0.75"/><line x1="6.5" y1="17" x2="13" y2="17" stroke="${colors.headingDecor}" stroke-width="1.4" stroke-linecap="round" opacity="0.75"/><g transform="rotate(-14 3.5 9.5)"><rect x="3" y="5.5" width="18" height="3.8" rx="1" fill="${colors.headingDecor}" stroke="${colors.headingDecor}" stroke-width="1.2"/><path d="M6.5 5.5L8.5 9.3M11.5 5.5L13.5 9.3M16.5 5.5L18.5 9.3" stroke="${frameText}" stroke-width="1.6" stroke-linecap="round"/></g></svg></span>`

      return `
        <section style="margin:${marginTop} 0 ${m.h2MarginBottom} 0;padding:9px 12px;background:${colors.tableAccent};border:1px solid ${theme.borderColor};border-radius:4px;max-width:100%;overflow:hidden;box-sizing:border-box;">
          <section style="display:flex;align-items:center;gap:10px;">
            ${prefix}
            <h2 style="margin:0;font-size:${fontSize + 2}px;font-weight:800;color:${colors.heading};line-height:1.4;flex:0 1 auto;min-width:0;word-break:break-word;overflow-wrap:anywhere;">${content}</h2>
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
          ? `<span style="flex-shrink:0;font-family:${FILM_MONO_FONT};font-size:${Math.max(11, fontSize - 2)}px;font-weight:700;color:${colors.headingDecor};">CUT ${h2Index}.${h3Index}</span>`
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
          <span style="font-family:${FILM_MONO_FONT};font-size:${Math.max(10, fontSize - 3)}px;font-weight:700;color:${colors.headingDecor};flex-shrink:0;">[NOTE]</span>
          <h4 style="margin:0;font-size:${fontSize}px;font-weight:700;color:${colors.heading};line-height:1.45;flex:1;min-width:0;word-break:break-word;">${content}</h4>
        </section>
      `
    },

    renderStrong(content: string, ctx: RenderContext): string {
      return `<strong style="font-weight:700;color:${ctx.colors.strong};">${content}</strong>`
    },

    renderInlineCode(text: string, ctx: RenderContext): string {
      const { colors, fontSize } = ctx
      return `<span style="padding:1px 6px;margin:0 2px;border-radius:2px;background:${colors.inlineCodeBg};color:${colors.inlineCodeText};font-family:${FILM_MONO_FONT};font-size:${Math.max(12, fontSize - 2)}px;font-weight:600;">${escapeHtml(text)}</span>`
    },

    renderCodeBlock(linesHtml: string, lang: string, ctx: RenderContext): string {
      const { colors, theme, motion, animated } = ctx
      const codeBadge = motion.renderCodeBadge(colors, animated)
      return `
        <section style="margin:18px 0;border-radius:4px;overflow:hidden;background:${colors.inlineCodeBg};border:1px solid ${theme.borderColor};">
          ${renderSprocketRow(colors.tableAccent, hexToRgba(colors.heading, 0.7), colors.bg, 12)}
          <section style="display:flex;align-items:center;justify-content:space-between;padding:7px 14px;background:${colors.tableAccent};border-top:1px solid ${theme.borderColor};border-bottom:1px solid ${theme.borderColor};">
            <span style="font-size:10.5px;font-weight:700;letter-spacing:1.2px;color:${colors.headingDecor};font-family:${FILM_MONO_FONT};">REEL · ${escapeHtml(lang || 'SCRIPT')}</span>
            <section style="flex-shrink:0;">${codeBadge}</section>
          </section>
          <section style="padding:12px 14px;">${linesHtml}</section>
          ${renderSprocketRow(colors.tableAccent, hexToRgba(colors.heading, 0.7), colors.bg, 12)}
        </section>
      `
    },

    renderList(items: string[], ordered: boolean, start: number, ctx: RenderContext): string {
      const { theme, colors, fontSize } = ctx
      const m = getTypographyMetrics(fontSize)
      const listHtml = items
        .map((body, idx) => {
          const marker = ordered
            ? `<span style="flex-shrink:0;min-width:24px;font-family:${FILM_MONO_FONT};font-size:12px;font-weight:800;color:${colors.listMarker};margin-right:4px;">${String(start + idx).padStart(2, '0')}/</span>`
            : `<span style="flex-shrink:0;min-width:14px;color:${colors.listMarker};font-size:11px;margin-top:3px;margin-right:6px;">▪</span>`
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
            `<th style="padding:9px 12px;border:1px solid ${theme.borderColor};background:${colors.tableAccent};color:${colors.headingDecor};font-family:${FILM_MONO_FONT};font-weight:800;text-align:${cell.align || 'left'};font-size:${fontSize - 1}px;">${cell.html}</th>`
        )
        .join('')
      const rowsHtml = rows
        .map((row, rIdx) => {
          const rowBg = rIdx % 2 === 1 ? hexToRgba(colors.tableAccent, 0.55) : 'transparent'
          const cells = row
            .map(
              (cell) =>
                `<td style="padding:9px 12px;border:1px solid ${theme.borderColor};background:${rowBg};color:${theme.text};text-align:${cell.align || 'left'};font-size:${fontSize - 1}px;">${cell.html}</td>`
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
        <section style="margin:14px 0;padding:12px 16px;background:${colors.tableAccent};border-top:1px solid ${theme.borderColor};border-bottom:1px solid ${theme.borderColor};border-left:4px solid ${colors.blockquoteAccent};border-radius:3px;color:${theme.text};font-size:${Math.max(13, fontSize - 1)}px;line-height:1.68;">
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
          <section style="background:${colors.tableAccent};border-radius:4px;overflow:hidden;border:1px solid ${theme.borderColor};">
            ${renderSprocketRow(colors.tableAccent, hexToRgba(colors.heading, 0.7), colors.bg)}
            <section style="padding:4px 8px;">
              <img src="${escapeHtml(href)}" alt="${escapeHtml(text)}" style="max-width:100%;height:auto;border-radius:2px;display:block;margin:0 auto;" />
            </section>
            ${renderSprocketRow(colors.tableAccent, hexToRgba(colors.heading, 0.7), colors.bg)}
          </section>
          ${text ? `<figcaption style="margin-top:8px;font-size:12px;color:${theme.textMuted};font-family:${FILM_MONO_FONT};">[ ${escapeHtml(text)} ]</figcaption>` : ''}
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
        ? `<img src="${escapeHtml(avatar)}" alt="${escapeHtml(authorName)}" style="width:34px;height:34px;border-radius:3px;object-fit:cover;border:1px solid ${hexToRgba(colors.headingDecor, 0.5)};flex-shrink:0;" />`
        : ''
      const endingDecor = motion.renderEndingDecor(colors, animated)
      const bodyHtml = formatEndingHtml(ending, authorName, colors.strong)

      return `
        <section style="margin:28px 0 8px 0;background:${colors.tableAccent};border:1.5px solid ${theme.borderColor};border-radius:4px;overflow:hidden;">
          ${renderSprocketRow(colors.tableAccent, hexToRgba(colors.heading, 0.7), colors.bg)}
          <section style="padding:14px 16px;">
            <section style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;padding-bottom:6px;border-bottom:1px solid ${theme.borderColor};">
              <span style="font-size:10px;font-weight:800;letter-spacing:1.8px;color:${colors.headingDecor};font-family:${FILM_MONO_FONT};">END CREDITS · 演职员表</span>
              <section style="flex-shrink:0;">${endingDecor}</section>
            </section>
            <p style="margin:0 0 10px 0;font-size:13px;line-height:1.78;color:${theme.text};">${bodyHtml}</p>
            <section style="display:flex;align-items:center;gap:8px;">
              ${avatarHtml}
              <span style="font-size:11.5px;font-weight:700;color:${colors.heading};font-family:${FILM_MONO_FONT};">WRITTEN BY ${escapeHtml(authorName)}${dateStr ? ` · ${escapeHtml(dateStr)}` : ''}</span>
            </section>
          </section>
        </section>
      `
    }
  }
}
