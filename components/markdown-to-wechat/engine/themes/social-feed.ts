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

export const socialFeedTheme: LayoutTheme = {
  id: 'social-feed',
  name: '即刻短笺',
  defaultPalette: {
    id: 'default',
    name: '默认',
    colors: {
      bg: '#FFFFFF',
      heading: '#0F1419',
      strong: '#1D9BF0',
      headingDecor: '#1D9BF0',
      divider: '#E2E8F0',
      listMarker: '#1D9BF0',
      tableAccent: '#F5F8FA',
      inlineCodeText: '#0369A1',
      inlineCodeBg: '#EDF6FD',
      blockquoteAccent: '#1D9BF0'
    }
  },
  text: '#1E293B',
  textMuted: '#64748B',
  borderColor: '#E2E8F0',
  codeBorder: '#CBD5E1',
  paragraphStyle: {
    textAlign: 'left'
  },
  slots: {
    renderBanner(title: string, ctx: RenderContext): string {
      const { colors, fontSize, author, theme, dateStr, meta } = ctx
      const authorLabel = author.trim() || DEFAULT_ARTICLE_META.author
      const category = meta.category.trim() || 'FOR YOU'
      const avatar = meta.avatar.trim() || DEFAULT_ARTICLE_META.avatar
      const avatarText = getContrastTextColor(colors.heading)
      const avatarHtml = avatar
        ? `<img src="${escapeHtml(avatar)}" alt="${escapeHtml(authorLabel)}" style="width:38px;height:38px;border-radius:50%;object-fit:cover;border:1px solid ${theme.borderColor};flex-shrink:0;" />`
        : `<span style="width:38px;height:38px;border-radius:50%;background:${colors.heading};color:${avatarText};font-size:14px;font-weight:800;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;">${escapeHtml(authorLabel.slice(0, 1))}</span>`
      const verifiedSvg = `<svg width="14" height="14" viewBox="0 0 24 24" fill="${colors.headingDecor}" style="display:inline-block;vertical-align:-2px;flex-shrink:0;"><path d="M22.25 12c0-1.43-.88-2.67-2.19-3.34.46-1.39.2-2.9-.81-3.91s-2.52-1.27-3.91-.81c-.66-1.31-1.91-2.19-3.34-2.19s-2.67.88-3.33 2.19c-1.4-.46-2.91-.2-3.92.81s-1.26 2.52-.8 3.91c-1.31.67-2.2 1.91-2.2 3.34s.89 2.67 2.2 3.34c-.46 1.39-.21 2.9.8 3.91s2.52 1.26 3.91.81c.67 1.31 1.91 2.19 3.34 2.19s2.68-.88 3.34-2.19c1.39.45 2.9.2 3.91-.81s1.27-2.52.81-3.91c1.31-.67 2.19-1.91 2.19-3.34zm-11.71 4.2L6.8 12.46l1.41-1.42 2.26 2.26 4.8-5.23 1.47 1.36-6.2 6.77z"/></svg>`
      const replySvg = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-2px;flex-shrink:0;"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>`
      const repostSvg = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-2px;flex-shrink:0;"><path d="m2 9 3-3 3 3"/><path d="M13 18H7a2 2 0 0 1-2-2V6"/><path d="m22 15-3 3-3-3"/><path d="M11 6h6a2 2 0 0 1 2 2v10"/></svg>`
      const heartSvg = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-2px;flex-shrink:0;"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`
      const badges = resolveTagList(meta.tags)
        .map(
          (t) =>
            `<span style="background:${colors.tableAccent};color:${colors.headingDecor};padding:2px 8px;border-radius:999px;font-size:10px;font-weight:600;border:1px solid ${hexToRgba(colors.headingDecor, 0.25)};">#${escapeHtml(t)}</span>`
        )
        .join('')

      const titleCore = `
        <section style="text-align:left;">
          <p style="font-size:10px;font-weight:700;letter-spacing:1.4px;color:${colors.headingDecor};margin:0 0 6px;text-transform:uppercase;">${escapeHtml(category)}</p>
          <p style="font-size:${fontSize + 4}px;font-weight:800;color:${colors.heading};margin:0;line-height:1.45;">
            ${escapeHtml(title)}
          </p>
        </section>
      `
      const bannerFrame = ctx.motion.renderBannerFrame(titleCore, colors, ctx.animated)

      return `
        <section style="margin:0 0 24px 0;background:${colors.bg};border:1px solid ${theme.borderColor};border-radius:16px;padding:14px 16px;max-width:100%;overflow:hidden;box-sizing:border-box;">
          <section style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px;">
            <section style="display:flex;align-items:center;gap:10px;min-width:0;">
              ${avatarHtml}
              <section style="min-width:0;">
                <p style="margin:0;font-size:14px;font-weight:800;color:${colors.heading};line-height:1.25;display:flex;align-items:center;gap:4px;">
                  <span>${escapeHtml(authorLabel)}</span>
                  ${verifiedSvg}
                </p>
                <p style="margin:2px 0 0;font-size:11.5px;color:${theme.textMuted};line-height:1.2;">@${escapeHtml(authorLabel.toLowerCase().replace(/\s+/g, ''))} · ${escapeHtml(dateStr || 'Just now')}</p>
              </section>
            </section>
            <span style="font-size:12px;color:${theme.textMuted};letter-spacing:1.5px;flex-shrink:0;">•••</span>
          </section>
          ${bannerFrame}
          <section style="margin-top:12px;padding-top:10px;border-top:1px solid ${theme.borderColor};display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <section style="display:flex;gap:5px;flex-wrap:wrap;">${badges}</section>
            <section style="display:inline-flex;align-items:center;gap:10px;font-size:11px;color:${theme.textMuted};">
              <span style="display:inline-flex;align-items:center;gap:3px;">${replySvg}<span>128</span></span>
              <span style="display:inline-flex;align-items:center;gap:3px;">${repostSvg}<span>49</span></span>
              <span style="display:inline-flex;align-items:center;gap:3px;">${heartSvg}<span>942</span></span>
            </section>
          </section>
        </section>
      `
    },

    renderToc(headings: string[], ctx: RenderContext): string {
      const { colors, theme, headingNumbering } = ctx
      const pills = headings
        .map((text, idx) => {
          const num = String(idx + 1).padStart(2, '0')
          const marker =
            headingNumbering === 'numeric'
              ? `<span style="color:${colors.headingDecor};font-weight:700;margin-right:8px;font-family:Menlo,Monaco,Consolas,monospace;font-size:11.5px;">${num}/</span>`
              : `<span style="display:inline-block;width:5px;height:5px;border-radius:50%;background:${colors.headingDecor};margin-right:8px;vertical-align:middle;"></span>`
          return `
            <p style="margin:0 0 6px 0;font-size:13px;line-height:1.55;color:${theme.text};">
              ${marker}<span>${escapeHtml(text)}</span>
            </p>
          `
        })
        .join('')

      const tocDecor = `<section style="width:70px;flex-shrink:0;">${ctx.motion.renderTocDecor(colors, ctx.animated)}</section>`

      return `
        <section style="margin:0 0 24px 0;padding:12px 16px;background:${colors.tableAccent};border-radius:14px;border:1px solid ${theme.borderColor};">
          <section style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:8px;padding-bottom:6px;border-bottom:1px solid ${theme.borderColor};">
            <p style="margin:0;font-size:10px;font-weight:800;letter-spacing:1.4px;color:${colors.headingDecor};">THREAD · 串推导览</p>
            ${tocDecor}
          </section>
          ${pills}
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
      const rail = railSvg ? `<section style="margin-top:2px;">${railSvg}</section>` : ''
      const pillText = getContrastTextColor(colors.headingDecor)
      const prefix =
        headingNumbering === 'numeric'
          ? `<span style="display:inline-flex;align-items:center;justify-content:center;padding:2px 9px;border-radius:999px;background:${colors.headingDecor};color:${pillText};font-size:11px;font-weight:800;font-family:Menlo,Monaco,Consolas,monospace;flex-shrink:0;">#${num}</span>`
          : `<span style="width:8px;height:8px;border-radius:50%;background:${colors.headingDecor};flex-shrink:0;display:inline-block;"></span>`

      return `
        <section style="margin:${marginTop} 0 ${m.h2MarginBottom} 0;padding-top:12px;border-top:1px solid ${theme.borderColor};max-width:100%;overflow:hidden;box-sizing:border-box;">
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
          ? `<span style="flex-shrink:0;font-family:Menlo,Monaco,Consolas,monospace;font-size:${Math.max(12, fontSize - 1)}px;font-weight:700;color:${colors.headingDecor};">#${h2Index}.${h3Index}</span>`
          : markerSvg
            ? `<span style="flex-shrink:0;display:inline-flex;align-items:center;">${markerSvg}</span>`
            : `<span style="width:5px;height:5px;border-radius:50%;background:${colors.headingDecor};flex-shrink:0;display:inline-block;"></span>`
      return `
        <section style="margin:${m.h3MarginTop} 0 ${m.h3MarginBottom} 0;padding-left:10px;border-left:2.5px solid ${colors.headingDecor};display:flex;align-items:center;gap:8px;max-width:100%;">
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
          <span style="padding:1px 7px;border-radius:999px;background:${hexToRgba(colors.headingDecor, 0.12)};color:${colors.headingDecor};font-size:${Math.max(11, fontSize - 2)}px;font-weight:700;flex-shrink:0;">#</span>
          <h4 style="margin:0;font-size:${fontSize}px;font-weight:700;color:${colors.heading};line-height:1.45;flex:1;min-width:0;word-break:break-word;">${content}</h4>
        </section>
      `
    },

    renderStrong(content: string, ctx: RenderContext): string {
      return `<strong style="font-weight:700;color:${ctx.colors.strong};">${content}</strong>`
    },

    renderInlineCode(text: string, ctx: RenderContext): string {
      const { colors, fontSize } = ctx
      return `<span style="padding:2px 6px;margin:0 2px;border-radius:6px;background:${colors.inlineCodeBg};color:${colors.inlineCodeText};font-family:Menlo,Monaco,Consolas,monospace;font-size:${Math.max(12, fontSize - 2)}px;font-weight:600;">${escapeHtml(text)}</span>`
    },

    renderCodeBlock(linesHtml: string, lang: string, ctx: RenderContext): string {
      const { colors, theme, motion, animated } = ctx
      const codeBadge = motion.renderCodeBadge(colors, animated)
      return `
        <section style="margin:18px 0;border-radius:14px;overflow:hidden;background:${colors.inlineCodeBg};border:1px solid ${theme.borderColor};">
          <section style="display:flex;align-items:center;justify-content:space-between;padding:8px 14px;background:${colors.tableAccent};border-bottom:1px solid ${theme.borderColor};">
            <span style="font-size:11px;font-weight:700;color:${colors.headingDecor};font-family:Menlo,Monaco,Consolas,monospace;">&lt;/&gt; ${escapeHtml(lang || 'snippet')}</span>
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
            ? `<span style="flex-shrink:0;min-width:20px;font-weight:700;color:${colors.listMarker};font-family:Menlo,Monaco,Consolas,monospace;margin-right:4px;">${start + idx}.</span>`
            : `<span style="flex-shrink:0;min-width:14px;font-weight:700;color:${colors.listMarker};margin-right:6px;">—</span>`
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
            `<th style="padding:10px 12px;border:none;border-bottom:1px solid ${theme.borderColor};background:${colors.tableAccent};color:${colors.heading};font-weight:700;text-align:${cell.align || 'left'};font-size:${fontSize - 1}px;">${cell.html}</th>`
        )
        .join('')
      const rowsHtml = rows
        .map((row, rIdx) => {
          const borderBottom = rIdx === rows.length - 1 ? 'none' : `1px solid ${theme.borderColor}`
          const cells = row
            .map(
              (cell) =>
                `<td style="padding:9px 12px;border:none;border-bottom:${borderBottom};color:${theme.text};text-align:${cell.align || 'left'};font-size:${fontSize - 1}px;">${cell.html}</td>`
            )
            .join('')
          return `<tr>${cells}</tr>`
        })
        .join('')

      return `<section style="margin:18px 0;border:1px solid ${theme.borderColor};border-radius:14px;overflow:hidden;"><section style="overflow-x:auto;"><table style="width:100%;margin:0;border-collapse:collapse;border-spacing:0;"><thead><tr>${headerCells}</tr></thead><tbody>${rowsHtml}</tbody></table></section></section>`
    },

    renderBlockquote(content: string, ctx: RenderContext): string {
      const { theme, colors, fontSize, motion, animated } = ctx
      const decor = motion.renderBlockquoteDecor(colors, animated)
      return `
        <section style="margin:14px 0;padding:12px 16px;background:${colors.tableAccent};border-radius:14px;border:1px solid ${theme.borderColor};color:${theme.text};font-size:${Math.max(13, fontSize - 1)}px;line-height:1.65;">
          <section style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">
            <span style="font-size:10px;font-weight:700;letter-spacing:1.2px;color:${colors.blockquoteAccent};font-family:Menlo,Monaco,Consolas,monospace;">QUOTE</span>
            <section style="width:28px;line-height:0;">${decor}</section>
          </section>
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
          <section style="background:${colors.bg};border-radius:14px;overflow:hidden;border:1px solid ${theme.borderColor};">
            <img src="${escapeHtml(href)}" alt="${escapeHtml(text)}" style="max-width:100%;height:auto;display:block;margin:0 auto;" />
          </section>
          ${text ? `<figcaption style="margin-top:8px;font-size:12px;color:${theme.textMuted};">${escapeHtml(text)}</figcaption>` : ''}
        </figure>
      `
    },

    renderEnding(ctx: RenderContext): string {
      const { meta, colors, theme, author, dateStr, motion, animated } = ctx
      const ending = meta.ending.trim()
      if (!ending) return ''
      const authorName = author.trim() || DEFAULT_ARTICLE_META.author
      const avatar = meta.avatar.trim() || DEFAULT_ARTICLE_META.avatar
      const avatarText = getContrastTextColor(colors.heading)
      const followText = getContrastTextColor(colors.headingDecor)
      const avatarHtml = avatar
        ? `<img src="${escapeHtml(avatar)}" alt="${escapeHtml(authorName)}" style="width:38px;height:38px;border-radius:50%;object-fit:cover;border:1px solid ${theme.borderColor};flex-shrink:0;" />`
        : `<span style="width:38px;height:38px;border-radius:50%;background:${colors.heading};color:${avatarText};font-size:14px;font-weight:800;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;">${escapeHtml(authorName.slice(0, 1))}</span>`
      const verifiedSvg = `<svg width="13" height="13" viewBox="0 0 24 24" fill="${colors.headingDecor}" style="display:inline-block;vertical-align:-2px;flex-shrink:0;"><path d="M22.25 12c0-1.43-.88-2.67-2.19-3.34.46-1.39.2-2.9-.81-3.91s-2.52-1.27-3.91-.81c-.66-1.31-1.91-2.19-3.34-2.19s-2.67.88-3.33 2.19c-1.4-.46-2.91-.2-3.92.81s-1.26 2.52-.8 3.91c-1.31.67-2.2 1.91-2.2 3.34s.89 2.67 2.2 3.34c-.46 1.39-.21 2.9.8 3.91s2.52 1.26 3.91.81c.67 1.31 1.91 2.19 3.34 2.19s2.68-.88 3.34-2.19c1.39.45 2.9.2 3.91-.81s1.27-2.52.81-3.91c1.31-.67 2.19-1.91 2.19-3.34zm-11.71 4.2L6.8 12.46l1.41-1.42 2.26 2.26 4.8-5.23 1.47 1.36-6.2 6.77z"/></svg>`
      const endingDecor = motion.renderEndingDecor(colors, animated)
      const bodyHtml = formatEndingHtml(ending, authorName, colors.strong)

      return `
        <section style="margin:28px 0 8px 0;padding:14px 16px;background:${colors.bg};border:1px solid ${theme.borderColor};border-radius:16px;">
          <section style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;padding-bottom:8px;border-bottom:1px solid ${theme.borderColor};">
            <span style="font-size:10px;font-weight:800;letter-spacing:1.4px;color:${theme.textMuted};">WHO TO FOLLOW · 作者</span>
            <section style="flex-shrink:0;">${endingDecor}</section>
          </section>
          <section style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px;">
            <section style="display:flex;align-items:center;gap:10px;min-width:0;">
              ${avatarHtml}
              <section style="min-width:0;">
                <p style="margin:0;font-size:13.5px;font-weight:800;color:${colors.heading};display:flex;align-items:center;gap:4px;">
                  <span>${escapeHtml(authorName)}</span>
                  ${verifiedSvg}
                </p>
                <p style="margin:2px 0 0;font-size:11px;color:${theme.textMuted};">@${escapeHtml(authorLabelToHandle(authorName))}${dateStr ? ` · ${escapeHtml(dateStr)}` : ''}</p>
              </section>
            </section>
            <span style="background:${colors.headingDecor};color:${followText};padding:4px 12px;border-radius:999px;font-size:11px;font-weight:700;flex-shrink:0;">Follow</span>
          </section>
          <p style="margin:0;font-size:13px;line-height:1.75;color:${theme.text};">${bodyHtml}</p>
        </section>
      `
    }
  }
}

function authorLabelToHandle(name: string): string {
  return name.toLowerCase().replace(/\s+/g, '')
}
