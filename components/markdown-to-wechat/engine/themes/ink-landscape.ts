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

const INK_SERIF_FONT = "'Songti SC','Noto Serif SC',Georgia,serif"
const CN_NUMS = ['壹', '贰', '叁', '肆', '伍', '陆', '柒', '捌', '玖', '拾']

export const inkLandscapeTheme: LayoutTheme = {
  id: 'ink-landscape',
  name: '山水墨卷',
  defaultPalette: {
    id: 'default',
    name: '默认',
    colors: {
      bg: '#F6F3EB',
      heading: '#1C1B18',
      strong: '#A63429',
      headingDecor: '#335C5C',
      divider: '#C7C1B2',
      listMarker: '#335C5C',
      tableAccent: '#EDE8DA',
      inlineCodeText: '#2A4B4B',
      inlineCodeBg: '#E7E1D1',
      blockquoteAccent: '#335C5C'
    }
  },
  text: '#262420',
  textMuted: '#6E6B62',
  borderColor: '#C7C1B2',
  codeBorder: '#B9B2A2',
  bodyFontFamily: INK_SERIF_FONT,
  paragraphStyle: {
    letterSpacing: '0.3px'
  },
  slots: {
    renderBanner(title: string, ctx: RenderContext): string {
      const { colors, fontSize, author, theme, dateStr, meta } = ctx
      const authorLabel = author.trim() || DEFAULT_ARTICLE_META.author
      const category = meta.category.trim() || 'INK LANDSCAPE'
      const avatar = meta.avatar.trim() || DEFAULT_ARTICLE_META.avatar
      const avatarHtml = avatar
        ? `<img src="${escapeHtml(avatar)}" alt="${escapeHtml(authorLabel)}" style="width:20px;height:20px;border-radius:50%;object-fit:cover;border:1px solid ${hexToRgba(colors.headingDecor, 0.35)};flex-shrink:0;" />`
        : ''
      const badges = resolveTagList(meta.tags)
        .map(
          (t) =>
            `<span style="background:${colors.bg};color:${colors.headingDecor};padding:2px 8px;border-radius:2px;font-size:10px;font-weight:600;border:1px solid ${theme.borderColor};">${escapeHtml(t)}</span>`
        )
        .join('')

      const titleCore = `
        <section style="text-align:center;">
          <p style="font-size:10px;font-weight:700;letter-spacing:3.2px;color:${colors.strong};margin:0 0 10px;text-transform:uppercase;">${escapeHtml(category)}</p>
          <p style="font-size:${fontSize + 5}px;font-weight:800;color:${colors.heading};margin:0;line-height:1.48;font-family:${INK_SERIF_FONT};">
            ${escapeHtml(title)}
          </p>
        </section>
      `
      const bannerFrame = ctx.motion.renderBannerFrame(titleCore, colors, ctx.animated)

      return `
        <section style="margin:0 0 26px 0;background:${colors.bg};border:1px solid ${theme.borderColor};border-radius:3px;overflow:hidden;max-width:100%;box-sizing:border-box;">
          <section style="display:flex;align-items:stretch;">
            <section style="width:8px;flex-shrink:0;background:${colors.heading};border-right:2px solid ${theme.borderColor};"></section>
            <section style="flex:1;min-width:0;padding:14px 12px 10px;">
              ${bannerFrame}
            </section>
            <section style="width:8px;flex-shrink:0;background:${colors.heading};border-left:2px solid ${theme.borderColor};"></section>
          </section>
          <section style="padding:10px 16px;background:${colors.tableAccent};border-top:1px solid ${theme.borderColor};display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <section style="display:flex;gap:5px;flex-wrap:wrap;">${badges}</section>
            <section style="display:flex;align-items:center;gap:7px;">
              ${avatarHtml}
              <span style="font-size:12px;color:${theme.textMuted};font-family:${INK_SERIF_FONT};">${escapeHtml(authorLabel)}${dateStr ? ` · ${escapeHtml(dateStr)}` : ''}</span>
            </section>
          </section>
        </section>
      `
    },

    renderToc(headings: string[], ctx: RenderContext): string {
      const { colors, theme, headingNumbering } = ctx
      const items = headings
        .map((text, idx) => {
          const num = CN_NUMS[idx] || String(idx + 1).padStart(2, '0')
          const prefix =
            headingNumbering === 'numeric'
              ? `<span style="display:inline-block;border:1px solid ${colors.strong};font-family:${INK_SERIF_FONT};font-size:11px;font-weight:700;color:${colors.strong};padding:0 5px;margin-right:10px;border-radius:1px;">${num}</span>`
              : `<span style="display:inline-block;width:2px;height:11px;background:${colors.headingDecor};margin-right:10px;vertical-align:middle;"></span>`
          return `
            <p style="margin:0 0 8px 0;font-size:13px;line-height:1.7;color:${theme.text};">
              ${prefix}<span>${escapeHtml(text)}</span>
            </p>
          `
        })
        .join('')

      const tocDecor = `<section style="width:70px;flex-shrink:0;">${ctx.motion.renderTocDecor(colors, ctx.animated)}</section>`

      return `
        <section style="margin:0 0 26px 0;padding:16px 18px;background:${colors.tableAccent};border-top:2px solid ${colors.heading};border-bottom:2px solid ${colors.heading};border-left:1px solid ${theme.borderColor};border-right:1px solid ${theme.borderColor};">
          <section style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px;padding-bottom:6px;border-bottom:1px solid ${theme.borderColor};">
            <p style="margin:0;font-size:10.5px;font-weight:700;letter-spacing:2.8px;color:${colors.headingDecor};font-family:${INK_SERIF_FONT};">卷首题跋 · 目录</p>
            ${tocDecor}
          </section>
          ${items}
        </section>
      `
    },

    renderH2(content: string, index: number, ctx: RenderContext): string {
      const { colors, fontSize, motion, animated, headingNumbering } = ctx
      const m = getTypographyMetrics(fontSize)
      const num = CN_NUMS[index - 1] || String(index).padStart(2, '0')
      const marginTop = index === 1 ? m.h2MarginTopFirst : m.h2MarginTop
      const badge = motion.renderSectionBadge(colors, animated, index)
      const railSvg = motion.renderSectionRail(colors, animated, index)
      const rail = railSvg ? `<section style="margin-top:3px;">${railSvg}</section>` : ''
      const sealText = getContrastTextColor(colors.strong)
      const prefix =
        headingNumbering === 'numeric'
          ? `<span style="background:${colors.strong};color:${sealText};font-size:12px;font-weight:800;padding:2px 6px;border-radius:2px;font-family:${INK_SERIF_FONT};flex-shrink:0;border:1px solid ${hexToRgba(colors.strong, 0.7)};">${num}</span>`
          : `<span style="display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="display:block;"><g transform="rotate(35 12 12)"><rect x="10.4" y="2" width="3.2" height="10.5" rx="1.4" fill="${colors.headingDecor}"/><rect x="10" y="12.2" width="4" height="1.8" rx="0.6" fill="${colors.strong}"/><path d="M10.1 14C9.5 16.5 10.2 19.6 12 22C13.8 19.6 14.5 16.5 13.9 14H10.1Z" fill="${colors.strong}"/></g></svg></span>`

      return `
        <section style="margin:${marginTop} 0 ${m.h2MarginBottom} 0;max-width:100%;overflow:hidden;box-sizing:border-box;">
          <section style="display:flex;align-items:center;gap:10px;">
            ${prefix}
            <h2 style="margin:0;font-size:${fontSize + 2}px;font-weight:800;color:${colors.heading};line-height:1.45;font-family:${INK_SERIF_FONT};flex:0 1 auto;min-width:0;word-break:break-word;overflow-wrap:anywhere;">${content}</h2>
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
          ? `<span style="flex-shrink:0;font-family:${INK_SERIF_FONT};font-size:${Math.max(12, fontSize - 1)}px;font-weight:700;color:${colors.headingDecor};padding-right:6px;border-right:1.5px solid ${colors.headingDecor};">${h2Index}.${h3Index}</span>`
          : markerSvg
            ? `<span style="flex-shrink:0;display:inline-flex;align-items:center;">${markerSvg}</span>`
            : `<span style="width:5px;height:5px;border-radius:50%;background:${colors.headingDecor};flex-shrink:0;display:inline-block;"></span>`
      return `
        <section style="margin:${m.h3MarginTop} 0 ${m.h3MarginBottom} 0;display:flex;align-items:center;gap:8px;max-width:100%;">
          ${prefix}
          <h3 style="margin:0;font-size:${fontSize + 1}px;line-height:1.45;font-weight:800;color:${colors.heading};font-family:${INK_SERIF_FONT};flex:1;min-width:0;word-break:break-word;">${content}</h3>
        </section>
      `
    },

    renderH4(content: string, ctx: RenderContext): string {
      const { colors, fontSize } = ctx
      const m = getTypographyMetrics(fontSize)
      return `
        <section style="margin:${m.h4MarginTop} 0 ${m.h4MarginBottom} 0;display:flex;align-items:center;gap:7px;max-width:100%;">
          <span style="width:6px;height:6px;border-radius:50%;background:${colors.strong};flex-shrink:0;display:inline-block;"></span>
          <h4 style="margin:0;font-size:${fontSize}px;font-weight:700;color:${colors.heading};font-family:${INK_SERIF_FONT};line-height:1.45;flex:1;min-width:0;word-break:break-word;">${content}</h4>
        </section>
      `
    },

    renderStrong(content: string, ctx: RenderContext): string {
      return `<strong style="font-weight:800;color:${ctx.colors.strong};">${content}</strong>`
    },

    renderInlineCode(text: string, ctx: RenderContext): string {
      const { colors, fontSize } = ctx
      return `<span style="padding:1px 6px;margin:0 2px;border-radius:2px;background:${colors.inlineCodeBg};color:${colors.inlineCodeText};font-family:Menlo,Monaco,Consolas,monospace;font-size:${Math.max(12, fontSize - 2)}px;font-weight:600;">${escapeHtml(text)}</span>`
    },

    renderCodeBlock(linesHtml: string, lang: string, ctx: RenderContext): string {
      const { colors, theme, motion, animated } = ctx
      const codeBadge = motion.renderCodeBadge(colors, animated)
      return `
        <section style="margin:18px 0;background:${colors.inlineCodeBg};border-top:1.5px solid ${colors.heading};border-bottom:1.5px solid ${colors.heading};border-left:1px solid ${theme.borderColor};border-right:1px solid ${theme.borderColor};">
          <section style="display:flex;align-items:center;justify-content:space-between;padding:7px 14px;background:${colors.tableAccent};border-bottom:1px solid ${theme.borderColor};">
            <span style="font-size:10.5px;font-weight:700;letter-spacing:2px;color:${colors.headingDecor};font-family:${INK_SERIF_FONT};">墨笺 · ${escapeHtml(lang || '文稿')}</span>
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
            ? `<span style="flex-shrink:0;min-width:28px;font-family:${INK_SERIF_FONT};font-weight:700;color:${colors.listMarker};margin-right:4px;">（${start + idx}）</span>`
            : `<span style="flex-shrink:0;min-width:14px;color:${colors.listMarker};font-size:11px;margin-top:4px;margin-right:6px;">◇</span>`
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
          (cell, cIdx) =>
            `<th style="padding:9px 12px;border:none;${cIdx > 0 ? `border-left:1px solid ${theme.borderColor};` : ''}background:${colors.tableAccent};color:${colors.heading};font-family:${INK_SERIF_FONT};font-weight:800;text-align:${cell.align || 'left'};font-size:${fontSize - 1}px;">${cell.html}</th>`
        )
        .join('')
      const rowsHtml = rows
        .map((row) => {
          const cells = row
            .map(
              (cell, cIdx) =>
                `<td style="padding:9px 12px;border:none;border-top:1px solid ${theme.borderColor};${cIdx > 0 ? `border-left:1px solid ${theme.borderColor};` : ''}color:${theme.text};text-align:${cell.align || 'left'};font-size:${fontSize - 1}px;">${cell.html}</td>`
            )
            .join('')
          return `<tr>${cells}</tr>`
        })
        .join('')

      return `<section style="margin:18px 0;border:1px solid ${colors.heading};overflow:hidden;"><section style="overflow-x:auto;"><table style="width:100%;margin:0;border-collapse:collapse;border-spacing:0;"><thead><tr>${headerCells}</tr></thead><tbody>${rowsHtml}</tbody></table></section></section>`
    },

    renderBlockquote(content: string, ctx: RenderContext): string {
      const { theme, colors, fontSize, motion, animated } = ctx
      const decor = motion.renderBlockquoteDecor(colors, animated)
      const decorHtml = decor
        ? `<section style="display:flex;justify-content:flex-start;margin-bottom:6px;line-height:0;"><section style="width:28px;">${decor}</section></section>`
        : ''
      return `
        <section style="margin:14px 0;padding:12px 16px;background:${colors.tableAccent};border-left:2.5px solid ${colors.blockquoteAccent};border-right:2px solid ${hexToRgba(colors.blockquoteAccent, 0.35)};color:${theme.text};font-size:${Math.max(13, fontSize - 1)}px;line-height:1.72;">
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
          <section style="background:${colors.tableAccent};border-radius:2px;padding:10px;border:1px solid ${theme.borderColor};">
            <img src="${escapeHtml(href)}" alt="${escapeHtml(text)}" style="max-width:100%;height:auto;border:1px solid ${hexToRgba(colors.heading, 0.2)};display:block;margin:0 auto;" />
          </section>
          ${text ? `<figcaption style="margin-top:8px;font-size:12px;color:${theme.textMuted};font-family:${INK_SERIF_FONT};">— ${escapeHtml(text)}</figcaption>` : ''}
        </figure>
      `
    },

    renderEnding(ctx: RenderContext): string {
      const { meta, colors, theme, author, dateStr, motion, animated } = ctx
      const ending = meta.ending.trim()
      if (!ending) return ''
      const authorName = author.trim() || DEFAULT_ARTICLE_META.author
      const avatar = meta.avatar.trim() || DEFAULT_ARTICLE_META.avatar
      const sealChar = escapeHtml(authorName.slice(0, 1) || '墨')
      const sealText = getContrastTextColor(colors.strong)
      const avatarHtml = avatar
        ? `<img src="${escapeHtml(avatar)}" alt="${escapeHtml(authorName)}" style="width:36px;height:36px;border-radius:50%;object-fit:cover;border:1px solid ${hexToRgba(colors.headingDecor, 0.35)};flex-shrink:0;" />`
        : `<span style="width:32px;height:32px;border-radius:3px;background:${colors.strong};color:${sealText};font-size:14px;font-weight:800;font-family:${INK_SERIF_FONT};display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;">${sealChar}</span>`
      const endingDecor = motion.renderEndingDecor(colors, animated)
      const bodyHtml = formatEndingHtml(ending, authorName, colors.strong)

      return `
        <section style="margin:30px 0 8px 0;padding:16px 18px;background:${colors.tableAccent};border-top:2px solid ${colors.heading};border-bottom:2px solid ${colors.heading};border-left:1px solid ${theme.borderColor};border-right:1px solid ${theme.borderColor};">
          <section style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;padding-bottom:6px;border-bottom:1px solid ${theme.borderColor};">
            <span style="font-size:10px;font-weight:700;letter-spacing:2.8px;color:${colors.headingDecor};font-family:${INK_SERIF_FONT};">墨卷款识 · 题记</span>
            <section style="flex-shrink:0;">${endingDecor}</section>
          </section>
          <p style="margin:0 0 12px 0;font-size:13.5px;line-height:1.85;color:${theme.text};font-family:${INK_SERIF_FONT};">${bodyHtml}</p>
          <section style="display:flex;align-items:center;justify-content:flex-end;gap:8px;">
            <span style="font-size:12px;color:${theme.textMuted};font-family:${INK_SERIF_FONT};">${escapeHtml(authorName)}${dateStr ? ` · ${escapeHtml(dateStr)}` : ''}</span>
            ${avatarHtml}
          </section>
        </section>
      `
    }
  }
}
