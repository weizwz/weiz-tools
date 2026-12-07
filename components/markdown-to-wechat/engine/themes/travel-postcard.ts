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

function renderAirmailStripes(primary: string, secondary: string, count = 12, height = 5): string {
  const stripes = Array.from({ length: count })
    .map(
      (_, idx) =>
        `<span style="flex:1;height:${height}px;background:${idx % 2 === 0 ? primary : secondary};opacity:0.9;"></span>`
    )
    .join('')
  return `<section style="display:flex;gap:4px;">${stripes}</section>`
}

export const travelPostcardTheme: LayoutTheme = {
  id: 'travel-postcard',
  name: '行旅明信',
  defaultPalette: {
    id: 'default',
    name: '默认',
    colors: {
      bg: '#FAF6EE',
      heading: '#26332B',
      strong: '#C2412D',
      headingDecor: '#2F6B55',
      divider: '#D6CEBC',
      listMarker: '#2F6B55',
      tableAccent: '#F1EBDC',
      inlineCodeText: '#8C2F20',
      inlineCodeBg: '#F4E5DF',
      blockquoteAccent: '#C2412D'
    }
  },
  text: '#2F3D34',
  textMuted: '#68786C',
  borderColor: '#D6CEBC',
  codeBorder: '#C7BFA9',
  slots: {
    renderBanner(title: string, ctx: RenderContext): string {
      const { colors, fontSize, author, dateStr, meta } = ctx
      const authorLabel = author.trim() || DEFAULT_ARTICLE_META.author
      const category = meta.category.trim() || 'AIR MAIL'
      const avatar = meta.avatar.trim() || DEFAULT_ARTICLE_META.avatar
      const barText = getContrastTextColor(colors.headingDecor)
      const tagBg = barText === '#FFFFFF' ? 'rgba(255,255,255,0.18)' : 'rgba(17,24,39,0.1)'
      const tagBorder = barText === '#FFFFFF' ? 'rgba(255,255,255,0.5)' : 'rgba(17,24,39,0.28)'
      const avatarHtml = avatar
        ? `<img src="${escapeHtml(avatar)}" alt="${escapeHtml(authorLabel)}" style="width:20px;height:20px;border-radius:50%;object-fit:cover;border:1px solid ${tagBorder};flex-shrink:0;" />`
        : ''
      const badges = resolveTagList(meta.tags)
        .map(
          (t) =>
            `<span style="background:${tagBg};padding:2px 7px;border-radius:2px;font-size:9px;color:${barText};font-weight:600;border:1px dashed ${tagBorder};">${escapeHtml(t)}</span>`
        )
        .join('')

      const titleCore = `
        <section style="text-align:center;">
          <section style="display:flex;align-items:center;justify-content:center;gap:8px;margin-bottom:8px;">
            <span style="border:1.5px dashed ${hexToRgba(colors.strong, 0.7)};padding:2px 8px;font-size:9px;font-weight:800;letter-spacing:2px;color:${colors.strong};text-transform:uppercase;">${escapeHtml(category)}</span>
          </section>
          <p style="font-size:${fontSize + 5}px;font-weight:800;color:${colors.heading};margin:0;line-height:1.42;">
            ${escapeHtml(title)}
          </p>
        </section>
      `
      const bannerFrame = ctx.motion.renderBannerFrame(titleCore, colors, ctx.animated)

      return `
        <section style="margin:0 0 24px 0;background:${colors.tableAccent};border:1.5px solid ${hexToRgba(colors.headingDecor, 0.4)};border-radius:8px;overflow:hidden;box-shadow:0 4px 16px -6px ${hexToRgba(colors.headingDecor, 0.16)};max-width:100%;box-sizing:border-box;">
          ${renderAirmailStripes(colors.strong, colors.headingDecor, 12, 5)}
          <section style="padding:14px 14px 10px;">
            ${bannerFrame}
          </section>
          <section style="background:${colors.headingDecor};padding:10px 18px;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;border-top:1px dashed ${tagBorder};">
            <section style="display:flex;align-items:center;gap:7px;">
              ${avatarHtml}
              <p style="font-size:12px;color:${barText};margin:0;font-weight:600;">FROM ${escapeHtml(authorLabel)}${dateStr ? ` · ${escapeHtml(dateStr)}` : ''}</p>
            </section>
            <section style="display:flex;gap:5px;flex-wrap:wrap;">${badges}</section>
          </section>
        </section>
      `
    },

    renderToc(headings: string[], ctx: RenderContext): string {
      const { colors, theme, headingNumbering } = ctx
      const stops = headings
        .map((text, idx) => {
          const num = String(idx + 1).padStart(2, '0')
          const prefix =
            headingNumbering === 'numeric'
              ? `<span style="font-family:Menlo,Monaco,Consolas,monospace;font-size:10px;font-weight:800;color:${colors.strong};margin-right:8px;">POST ${num}</span>`
              : `<span style="display:inline-block;width:7px;height:7px;border-radius:2px;background:${colors.strong};margin-right:8px;vertical-align:middle;"></span>`
          return `
            <p style="margin:0 0 7px 0;padding-bottom:5px;border-bottom:1px dashed ${hexToRgba(colors.headingDecor, 0.25)};font-size:13px;line-height:1.55;color:${theme.text};">
              ${prefix}<span>${escapeHtml(text)}</span>
            </p>
          `
        })
        .join('')

      const tocDecor = `<section style="width:72px;flex-shrink:0;">${ctx.motion.renderTocDecor(colors, ctx.animated)}</section>`

      return `
        <section style="margin:0 0 24px 0;padding:14px 16px;background:${colors.tableAccent};border:1.5px dashed ${hexToRgba(colors.headingDecor, 0.5)};border-radius:8px;">
          <section style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:8px;">
            <p style="margin:0;font-size:10px;font-weight:800;letter-spacing:1.6px;color:${colors.headingDecor};">ITINERARY · 邮路坐标</p>
            ${tocDecor}
          </section>
          ${stops}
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
      const rail = railSvg ? `<section style="margin-top:2px;">${railSvg}</section>` : ''
      const prefix =
        headingNumbering === 'numeric'
          ? `<span style="display:inline-block;background:${colors.tableAccent};border:1.5px dashed ${colors.strong};color:${colors.strong};font-size:12px;font-weight:800;padding:2px 7px;border-radius:3px;font-family:Menlo,Monaco,Consolas,monospace;flex-shrink:0;">${num}</span>`
          : `<span style="width:8px;height:16px;border-radius:2px;background:${colors.strong};flex-shrink:0;display:inline-block;"></span>`

      return `
        <section style="margin:${marginTop} 0 ${m.h2MarginBottom} 0;padding-bottom:6px;border-bottom:1px dashed ${colors.divider};max-width:100%;overflow:hidden;box-sizing:border-box;">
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
          ? `<span style="flex-shrink:0;font-family:Menlo,Monaco,Consolas,monospace;font-size:${Math.max(11, fontSize - 2)}px;font-weight:800;color:${colors.strong};">▸ ${h2Index}.${h3Index}</span>`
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
          <span style="padding:1px 6px;border:1px dashed ${colors.headingDecor};border-radius:2px;color:${colors.headingDecor};font-size:${Math.max(10, fontSize - 3)}px;font-weight:700;font-family:Menlo,Monaco,Consolas,monospace;flex-shrink:0;">MEMO</span>
          <h4 style="margin:0;font-size:${fontSize}px;font-weight:700;color:${colors.heading};line-height:1.45;flex:1;min-width:0;word-break:break-word;">${content}</h4>
        </section>
      `
    },

    renderStrong(content: string, ctx: RenderContext): string {
      return `<strong style="font-weight:700;color:${ctx.colors.strong};">${content}</strong>`
    },

    renderInlineCode(text: string, ctx: RenderContext): string {
      const { colors, fontSize } = ctx
      return `<span style="padding:2px 6px;margin:0 2px;border-radius:3px;background:${colors.inlineCodeBg};color:${colors.inlineCodeText};font-family:Menlo,Monaco,Consolas,monospace;font-size:${Math.max(12, fontSize - 2)}px;font-weight:600;">${escapeHtml(text)}</span>`
    },

    renderCodeBlock(linesHtml: string, lang: string, ctx: RenderContext): string {
      const { colors, motion, animated } = ctx
      const codeBadge = motion.renderCodeBadge(colors, animated)
      return `
        <section style="margin:18px 0;border-radius:6px;overflow:hidden;background:${colors.inlineCodeBg};border:1.5px dashed ${hexToRgba(colors.headingDecor, 0.45)};">
          ${renderAirmailStripes(colors.strong, colors.headingDecor, 12, 3)}
          <section style="display:flex;align-items:center;justify-content:space-between;padding:8px 14px;background:${colors.tableAccent};border-bottom:1px dashed ${colors.divider};">
            <span style="font-size:10.5px;font-weight:800;letter-spacing:1.2px;color:${colors.headingDecor};font-family:Menlo,Monaco,Consolas,monospace;">AIRMAIL NOTE · ${escapeHtml(lang || 'text')}</span>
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
            ? `<span style="flex-shrink:0;min-width:22px;font-family:Menlo,Monaco,Consolas,monospace;font-size:12px;font-weight:800;color:${colors.strong};margin-right:4px;">${String(start + idx).padStart(2, '0')}.</span>`
            : `<span style="flex-shrink:0;min-width:14px;font-weight:800;color:${colors.listMarker};margin-right:4px;">▸</span>`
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
      const borderCol = hexToRgba(colors.headingDecor, 0.35)
      const headerCells = headers
        .map(
          (cell) =>
            `<th style="padding:10px 12px;border:1px dashed ${borderCol};background:${colors.tableAccent};color:${colors.heading};font-weight:800;text-align:${cell.align || 'left'};font-size:${fontSize - 1}px;">${cell.html}</th>`
        )
        .join('')
      const rowsHtml = rows
        .map((row, rIdx) => {
          const rowBg = rIdx % 2 === 1 ? hexToRgba(colors.tableAccent, 0.55) : 'transparent'
          const cells = row
            .map(
              (cell) =>
                `<td style="padding:9px 12px;border:1px dashed ${borderCol};background:${rowBg};color:${theme.text};text-align:${cell.align || 'left'};font-size:${fontSize - 1}px;">${cell.html}</td>`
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
        <section style="margin:14px 0;padding:12px 16px;background:${colors.tableAccent};border:1px dashed ${hexToRgba(colors.blockquoteAccent, 0.45)};border-left:4px solid ${colors.blockquoteAccent};border-radius:6px;color:${theme.text};font-size:${Math.max(13, fontSize - 1)}px;line-height:1.68;">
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
          <section style="background:${colors.tableAccent};border-radius:6px;padding:10px 10px 14px;border:1px solid ${theme.borderColor};box-shadow:0 4px 12px -4px rgba(0,0,0,0.08);">
            <img src="${escapeHtml(href)}" alt="${escapeHtml(text)}" style="max-width:100%;height:auto;border-radius:3px;display:block;margin:0 auto;" />
            ${text ? `<p style="margin:10px 0 0;font-size:12px;color:${theme.textMuted};letter-spacing:0.4px;">${escapeHtml(text)}</p>` : ''}
          </section>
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
        ? `<img src="${escapeHtml(avatar)}" alt="${escapeHtml(authorName)}" style="width:40px;height:40px;border-radius:4px;object-fit:cover;border:1.5px dashed ${colors.headingDecor};padding:2px;background:${colors.bg};flex-shrink:0;" />`
        : ''
      const endingDecor = motion.renderEndingDecor(colors, animated)
      const bodyHtml = formatEndingHtml(ending, authorName, colors.strong)

      return `
        <section style="margin:28px 0 8px 0;background:${colors.tableAccent};border:1.5px dashed ${hexToRgba(colors.headingDecor, 0.5)};border-radius:8px;overflow:hidden;">
          <section style="padding:10px 16px;background:${hexToRgba(colors.headingDecor, 0.08)};border-bottom:1px dashed ${hexToRgba(colors.headingDecor, 0.35)};display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <span style="font-size:10px;font-weight:800;letter-spacing:1.8px;color:${colors.headingDecor};font-family:Menlo,Monaco,Consolas,monospace;">POSTMARK · 寄件人</span>
            <section style="flex-shrink:0;">${endingDecor}</section>
          </section>
          <section style="padding:14px 16px;">
            <section style="display:flex;align-items:center;gap:10px;margin-bottom:10px;">
              ${avatarHtml}
              <section style="min-width:0;flex:1;">
                <p style="margin:0;font-size:13.5px;font-weight:800;color:${colors.heading};">FROM ${escapeHtml(authorName)}</p>
                ${dateStr ? `<p style="margin:2px 0 0;font-size:11px;color:${colors.strong};font-family:Menlo,Monaco,Consolas,monospace;">STAMP · ${escapeHtml(dateStr)}</p>` : ''}
              </section>
            </section>
            <p style="margin:0;font-size:13px;line-height:1.78;color:${theme.text};">${bodyHtml}</p>
          </section>
        </section>
      `
    }
  }
}
