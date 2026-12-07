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

export const swimmingPoolTheme: LayoutTheme = {
  id: 'swimming-pool',
  name: '戏水泳池',
  defaultPalette: {
    id: 'default',
    name: '默认',
    colors: {
      bg: '#F2FAFD',
      heading: '#0C4A6E',
      strong: '#0284C7',
      headingDecor: '#0284C7',
      divider: '#BAE6FD',
      listMarker: '#0EA5E9',
      tableAccent: '#E0F4FC',
      inlineCodeText: '#0369A1',
      inlineCodeBg: '#E0F4FC',
      blockquoteAccent: '#38BDF8'
    }
  },
  text: '#164E63',
  textMuted: '#4B8AA3',
  borderColor: '#BAE6FD',
  codeBorder: '#7DD3FC',
  slots: {
    renderBanner(title: string, ctx: RenderContext): string {
      const { colors, fontSize, author, theme, dateStr, meta } = ctx
      const authorLabel = author.trim() || DEFAULT_ARTICLE_META.author
      const category = meta.category.trim() || 'POOL PARTY'
      const avatar = meta.avatar.trim() || DEFAULT_ARTICLE_META.avatar
      const avatarHtml = avatar
        ? `<img src="${escapeHtml(avatar)}" alt="${escapeHtml(authorLabel)}" style="width:22px;height:22px;border-radius:58% 42% 52% 48% / 48% 55% 45% 52%;object-fit:cover;border:1.5px solid ${colors.headingDecor};flex-shrink:0;" />`
        : ''
      const badges = resolveTagList(meta.tags)
        .map(
          (t) =>
            `<span style="background:${colors.bg};color:${colors.headingDecor};padding:2px 9px;border-radius:14px 10px 16px 8px;font-size:10px;font-weight:700;border:1px solid ${hexToRgba(colors.headingDecor, 0.35)};">${escapeHtml(t)}</span>`
        )
        .join('')

      const titleCore = `
        <section style="text-align:center;">
          <section style="display:inline-flex;align-items:center;gap:6px;margin-bottom:8px;padding:3px 12px;background:${hexToRgba(colors.blockquoteAccent, 0.2)};border-radius:18px 10px 16px 12px;">
            <span style="width:7px;height:7px;border-radius:60% 40% 55% 45%;background:${colors.headingDecor};display:inline-block;"></span>
            <span style="font-size:10px;font-weight:800;letter-spacing:1.8px;color:${colors.headingDecor};text-transform:uppercase;">${escapeHtml(category)}</span>
          </section>
          <p style="font-size:${fontSize + 5}px;font-weight:900;color:${colors.heading};margin:0;line-height:1.4;">
            ${escapeHtml(title)}
          </p>
        </section>
      `
      const bannerFrame = ctx.motion.renderBannerFrame(titleCore, colors, ctx.animated)

      return `
        <section style="margin:0 0 24px 0;background:linear-gradient(155deg,${colors.bg} 0%,${colors.tableAccent} 100%);border:2px solid ${colors.divider};border-radius:28px 18px 32px 20px;padding:14px 14px 12px;box-shadow:0 6px 20px -8px ${hexToRgba(colors.headingDecor, 0.22)};max-width:100%;overflow:hidden;box-sizing:border-box;">
          ${bannerFrame}
          <section style="margin-top:12px;padding:10px 12px;background:${hexToRgba(colors.inlineCodeBg, 0.65)};border-radius:16px 22px 14px 20px;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <section style="display:flex;align-items:center;gap:7px;">
              ${avatarHtml}
              <span style="font-size:12px;color:${theme.text};font-weight:600;">${escapeHtml(authorLabel)}${dateStr ? ` · ${escapeHtml(dateStr)}` : ''}</span>
            </section>
            <section style="display:flex;gap:5px;flex-wrap:wrap;">${badges}</section>
          </section>
        </section>
      `
    },

    renderToc(headings: string[], ctx: RenderContext): string {
      const { colors, theme, headingNumbering } = ctx
      const bubbleText = getContrastTextColor(colors.headingDecor)
      const rows = headings
        .map((text, idx) => {
          const num = String(idx + 1).padStart(2, '0')
          const prefix =
            headingNumbering === 'numeric'
              ? `<span style="display:inline-flex;align-items:center;justify-content:center;min-width:22px;height:20px;padding:0 6px;border-radius:58% 42% 48% 52% / 46% 56% 44% 54%;background:${colors.headingDecor};color:${bubbleText};font-size:10px;font-weight:800;margin-right:8px;">${num}</span>`
              : `<span style="display:inline-block;width:9px;height:8px;border-radius:60% 40% 55% 45%;background:${colors.blockquoteAccent};margin-right:8px;vertical-align:middle;"></span>`
          return `
            <p style="margin:0 0 8px 0;font-size:13px;line-height:1.55;color:${theme.text};display:flex;align-items:center;">
              ${prefix}<span style="flex:1;min-width:0;">${escapeHtml(text)}</span>
            </p>
          `
        })
        .join('')

      const tocDecor = `<section style="width:70px;flex-shrink:0;">${ctx.motion.renderTocDecor(colors, ctx.animated)}</section>`

      return `
        <section style="margin:0 0 24px 0;padding:14px 16px;background:${colors.tableAccent};border:1.5px solid ${colors.divider};border-radius:20px 28px 18px 26px;">
          <section style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px;padding-bottom:6px;border-bottom:1px dashed ${colors.divider};">
            <p style="margin:0;font-size:10px;font-weight:800;letter-spacing:1.6px;color:${colors.headingDecor};">POOL MAP · 水域导览</p>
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
      const bubbleText = getContrastTextColor(colors.headingDecor)
      const prefix =
        headingNumbering === 'numeric'
          ? `<span style="display:inline-flex;align-items:center;justify-content:center;padding:3px 9px;border-radius:54% 46% 60% 40% / 44% 58% 42% 56%;background:${colors.headingDecor};color:${bubbleText};font-size:12px;font-weight:800;flex-shrink:0;">${num}</span>`
          : `<span style="width:12px;height:12px;border-radius:62% 38% 45% 55% / 48% 60% 40% 52%;background:${colors.blockquoteAccent};border:2px solid ${colors.headingDecor};flex-shrink:0;display:inline-block;"></span>`

      return `
        <section style="margin:${marginTop} 0 ${m.h2MarginBottom} 0;max-width:100%;overflow:hidden;box-sizing:border-box;">
          <section style="padding:8px 12px;background:${hexToRgba(colors.tableAccent, 0.72)};border:1.5px solid ${colors.divider};border-radius:20px 14px 22px 16px;">
            <section style="display:flex;align-items:center;gap:9px;">
              ${prefix}
              <h2 style="margin:0;font-size:${fontSize + 2}px;font-weight:800;color:${colors.heading};line-height:1.38;flex:0 1 auto;min-width:0;word-break:break-word;overflow-wrap:anywhere;">${content}</h2>
              ${badge ? `<section style="flex:1;min-width:52px;display:flex;align-items:center;">${badge}</section>` : ''}
            </section>
            ${rail}
          </section>
        </section>
      `
    },

    renderH3(content: string, h2Index: number, h3Index: number, ctx: RenderContext): string {
      const { colors, fontSize, motion, animated, headingNumbering } = ctx
      const m = getTypographyMetrics(fontSize)
      const markerSvg = motion.renderH3Marker(colors, animated)
      const prefix =
        headingNumbering === 'numeric' && h2Index > 0
          ? `<span style="flex-shrink:0;padding:2px 8px;border-radius:14px 10px 16px 8px;background:${colors.tableAccent};border:1px solid ${colors.divider};color:${colors.headingDecor};font-size:${Math.max(11, fontSize - 2)}px;font-weight:800;">${h2Index}.${h3Index}</span>`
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
        <section style="margin:${m.h4MarginTop} 0 ${m.h4MarginBottom} 0;display:flex;align-items:center;gap:6px;max-width:100%;">
          <span style="display:inline-block;padding:1px 8px;border-radius:12px 8px 14px 8px;background:${hexToRgba(colors.blockquoteAccent, 0.2)};color:${colors.headingDecor};font-size:${Math.max(11, fontSize - 2)}px;font-weight:800;flex-shrink:0;">〰</span>
          <h4 style="margin:0;font-size:${fontSize}px;font-weight:700;color:${colors.heading};line-height:1.45;flex:1;min-width:0;word-break:break-word;">${content}</h4>
        </section>
      `
    },

    renderStrong(content: string, ctx: RenderContext): string {
      return `<strong style="font-weight:700;color:${ctx.colors.strong};">${content}</strong>`
    },

    renderInlineCode(text: string, ctx: RenderContext): string {
      const { colors, fontSize } = ctx
      return `<span style="padding:2px 8px;margin:0 2px;border-radius:999px;background:${colors.inlineCodeBg};color:${colors.inlineCodeText};font-family:Menlo,Monaco,Consolas,monospace;font-size:${Math.max(12, fontSize - 2)}px;font-weight:600;">${escapeHtml(text)}</span>`
    },

    renderCodeBlock(linesHtml: string, lang: string, ctx: RenderContext): string {
      const { colors, motion, animated } = ctx
      const codeBadge = motion.renderCodeBadge(colors, animated)
      const headerHtml = `<section style="display:flex;align-items:center;justify-content:space-between;padding:9px 14px;background:${colors.tableAccent};border-bottom:1px dashed ${colors.divider};">
        <section style="display:flex;align-items:center;gap:6px;">
          <span style="display:inline-block;width:9px;height:9px;border-radius:60% 40% 55% 45%;background:${colors.headingDecor};"></span>
          <span style="display:inline-block;width:7px;height:7px;border-radius:45% 55% 40% 60%;background:${colors.listMarker};"></span>
          <span style="display:inline-block;width:6px;height:6px;border-radius:50%;background:${colors.blockquoteAccent};margin-right:4px;"></span>
          <span style="font-size:10.5px;font-weight:800;color:${colors.inlineCodeText};font-family:Menlo,Monaco,Consolas,monospace;letter-spacing:1px;">POOL LOG · ${escapeHtml(lang || 'code')}</span>
        </section>
        <section style="flex-shrink:0;">${codeBadge}</section>
      </section>`

      return `
        <section style="margin:18px 0;border-radius:20px 14px 22px 16px;overflow:hidden;background:${colors.inlineCodeBg};border:1.5px solid ${colors.divider};box-shadow:0 4px 14px -8px ${hexToRgba(colors.headingDecor, 0.22)};">
          ${headerHtml}
          <section style="padding:12px 14px;">${linesHtml}</section>
        </section>
      `
    },

    renderList(items: string[], ordered: boolean, start: number, ctx: RenderContext): string {
      const { theme, colors, fontSize } = ctx
      const m = getTypographyMetrics(fontSize)
      const numText = getContrastTextColor(colors.listMarker)
      const listHtml = items
        .map((body, idx) => {
          const marker = ordered
            ? `<span style="display:inline-flex;align-items:center;justify-content:center;min-width:20px;height:20px;border-radius:56% 44% 52% 48% / 44% 58% 42% 56%;background:${colors.listMarker};color:${numText};font-size:10.5px;font-weight:800;margin-right:8px;margin-top:4px;flex-shrink:0;">${start + idx}</span>`
            : `<span style="width:8px;height:8px;border-radius:62% 38% 45% 55% / 48% 60% 40% 52%;background:${colors.listMarker};margin-right:10px;margin-top:${Math.round(fontSize * 0.72)}px;flex-shrink:0;display:inline-block;"></span>`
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
            `<th style="padding:10px 12px;border:none;border-bottom:1.5px dashed ${colors.divider};background:${colors.tableAccent};color:${colors.heading};font-weight:800;text-align:${cell.align || 'left'};font-size:${fontSize - 1}px;">${cell.html}</th>`
        )
        .join('')
      const rowsHtml = rows
        .map((row, rIdx) => {
          const rowBg = rIdx % 2 === 1 ? hexToRgba(colors.tableAccent, 0.5) : 'transparent'
          const borderBottom = rIdx === rows.length - 1 ? 'none' : `1px dashed ${colors.divider}`
          const cells = row
            .map(
              (cell) =>
                `<td style="padding:9px 12px;border:none;border-bottom:${borderBottom};background:${rowBg};color:${theme.text};text-align:${cell.align || 'left'};font-size:${fontSize - 1}px;">${cell.html}</td>`
            )
            .join('')
          return `<tr>${cells}</tr>`
        })
        .join('')

      return `<section style="margin:18px 0;border:1.5px solid ${colors.divider};border-radius:18px 12px 20px 14px;overflow:hidden;"><section style="overflow-x:auto;"><table style="width:100%;margin:0;border-collapse:collapse;border-spacing:0;"><thead><tr>${headerCells}</tr></thead><tbody>${rowsHtml}</tbody></table></section></section>`
    },

    renderBlockquote(content: string, ctx: RenderContext): string {
      const { theme, colors, fontSize, motion, animated } = ctx
      const decor = motion.renderBlockquoteDecor(colors, animated)
      const decorHtml = decor
        ? `<section style="display:flex;justify-content:flex-start;margin-bottom:6px;line-height:0;"><section style="width:28px;">${decor}</section></section>`
        : ''
      return `
        <section style="margin:14px 0;padding:12px 16px;background:${colors.tableAccent};border:1.5px solid ${colors.divider};border-left:4px solid ${colors.headingDecor};border-radius:14px 24px 18px 22px;color:${theme.text};font-size:${Math.max(13, fontSize - 1)}px;line-height:1.68;">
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
          <section style="background:${colors.tableAccent};border-radius:22px 14px 26px 16px;padding:8px;border:1.5px solid ${colors.divider};box-shadow:0 4px 14px -6px ${hexToRgba(colors.headingDecor, 0.22)};">
            <img src="${escapeHtml(href)}" alt="${escapeHtml(text)}" style="max-width:100%;height:auto;border-radius:16px 10px 18px 12px;display:block;margin:0 auto;" />
          </section>
          ${text ? `<figcaption style="margin-top:8px;font-size:12px;color:${theme.textMuted};">〰 ${escapeHtml(text)}</figcaption>` : ''}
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
        ? `<img src="${escapeHtml(avatar)}" alt="${escapeHtml(authorName)}" style="width:36px;height:36px;border-radius:56% 44% 48% 52% / 44% 58% 42% 56%;object-fit:cover;border:1.5px solid ${colors.headingDecor};flex-shrink:0;" />`
        : ''
      const endingDecor = motion.renderEndingDecor(colors, animated)
      const bodyHtml = formatEndingHtml(ending, authorName, colors.headingDecor)

      return `
        <section style="margin:28px 0 8px 0;padding:16px 18px;background:${colors.tableAccent};border:1.5px solid ${colors.divider};border-top:3px solid ${colors.headingDecor};border-radius:26px 16px 28px 18px;box-shadow:0 4px 16px -8px ${hexToRgba(colors.headingDecor, 0.22)};">
          <section style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;">
            <span style="display:inline-flex;align-items:center;gap:6px;font-size:10px;font-weight:800;letter-spacing:1.6px;color:${colors.headingDecor};background:${colors.bg};padding:3px 10px;border-radius:14px 10px 16px 8px;">
              <span style="width:6px;height:6px;border-radius:50%;background:${colors.blockquoteAccent};display:inline-block;"></span>
              SPLASH · 泳池小记
            </span>
            <section style="flex-shrink:0;">${endingDecor}</section>
          </section>
          <p style="margin:0 0 12px 0;font-size:13px;line-height:1.8;color:${theme.text};">${bodyHtml}</p>
          <section style="padding-top:8px;border-top:1px dashed ${colors.divider};display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <section style="display:flex;align-items:center;gap:8px;">
              ${avatarHtml}
              <span style="font-size:12px;font-weight:700;color:${colors.heading};">${escapeHtml(authorName)}</span>
            </section>
            <span style="font-size:11px;color:${theme.textMuted};">${escapeHtml(dateStr)}</span>
          </section>
        </section>
      `
    }
  }
}
