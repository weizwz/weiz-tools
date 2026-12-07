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

export const knowledgeCardTheme: LayoutTheme = {
  id: 'knowledge-card',
  name: '知微卡片',
  defaultPalette: {
    id: 'default',
    name: '默认',
    colors: {
      bg: '#FFFFFF',
      heading: '#1E1B4B',
      strong: '#3B5BDB',
      headingDecor: '#3B5BDB',
      divider: '#C7D2FE',
      listMarker: '#3B5BDB',
      tableAccent: '#EEF2FF',
      inlineCodeText: '#312E81',
      inlineCodeBg: '#EEF2FF',
      blockquoteAccent: '#4F46E5'
    }
  },
  text: '#334155',
  textMuted: '#64748B',
  borderColor: '#E0E7FF',
  codeBorder: '#C7D2FE',
  slots: {
    renderBanner(title: string, ctx: RenderContext): string {
      const { colors, fontSize, author, dateStr, meta } = ctx
      const authorLabel = author.trim() || DEFAULT_ARTICLE_META.author
      const category = meta.category.trim() || 'FULL ARTICLE'
      const avatar = meta.avatar.trim() || DEFAULT_ARTICLE_META.avatar
      const barText = getContrastTextColor(colors.headingDecor)
      const barMuted = barText === '#FFFFFF' ? 'rgba(255,255,255,0.22)' : 'rgba(17,24,39,0.1)'
      const avatarBorder = barText === '#FFFFFF' ? 'rgba(255,255,255,0.6)' : 'rgba(17,24,39,0.28)'
      const avatarHtml = avatar
        ? `<img src="${escapeHtml(avatar)}" alt="${escapeHtml(authorLabel)}" style="width:20px;height:20px;border-radius:50%;object-fit:cover;border:1px solid ${avatarBorder};flex-shrink:0;" />`
        : ''
      const badges = resolveTagList(meta.tags)
        .map(
          (t) =>
            `<span style="background:${barMuted};padding:2px 8px;border-radius:4px;font-size:10px;color:${barText};font-weight:600;">${escapeHtml(t)}</span>`
        )
        .join('')

      const titleCore = `
        <section style="text-align:center;">
          <p style="font-size:10px;font-weight:800;letter-spacing:2px;color:${colors.headingDecor};margin:0 0 8px;text-transform:uppercase;">${escapeHtml(category)}</p>
          <p style="font-size:${fontSize + 5}px;font-weight:800;color:${colors.heading};margin:0;line-height:1.38;letter-spacing:-0.3px;">
            ${escapeHtml(title)}
          </p>
        </section>
      `
      const bannerFrame = ctx.motion.renderBannerFrame(titleCore, colors, ctx.animated)

      return `
        <section style="margin:0 0 24px 0;background:${colors.bg};border-radius:14px;overflow:hidden;border:1px solid ${hexToRgba(colors.headingDecor, 0.22)};box-shadow:0 4px 16px -6px ${hexToRgba(colors.headingDecor, 0.16)};max-width:100%;box-sizing:border-box;">
          <section style="padding:14px 14px 10px;background:linear-gradient(135deg,${hexToRgba(colors.headingDecor, 0.06)} 0%,${colors.bg} 75%);">
            ${bannerFrame}
          </section>
          <section style="background:${colors.headingDecor};padding:10px 18px;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <section style="display:flex;align-items:center;gap:7px;">
              ${avatarHtml}
              <p style="font-size:12px;color:${barText};margin:0;font-weight:600;">${escapeHtml(authorLabel)}${dateStr ? ` · ${escapeHtml(dateStr)}` : ''}</p>
            </section>
            <section style="display:flex;gap:5px;flex-wrap:wrap;">${badges}</section>
          </section>
        </section>
      `
    },

    renderToc(headings: string[], ctx: RenderContext): string {
      const { colors, headingNumbering } = ctx
      const firstCardText = getContrastTextColor(colors.headingDecor)
      const firstCardSub = firstCardText === '#FFFFFF' ? 'rgba(255,255,255,0.82)' : 'rgba(17,24,39,0.72)'
      const cards = headings
        .map((text, idx) => {
          const num = String(idx + 1).padStart(2, '0')
          const indicator =
            headingNumbering === 'numeric'
              ? `CARD ${num}`
              : `<span style="display:inline-block;width:6px;height:6px;border-radius:50%;background:${idx === 0 ? firstCardText : colors.headingDecor};vertical-align:middle;margin-right:4px;"></span>SECTION`
          const titleColor = idx === 0 ? firstCardText : colors.heading
          const titleHtml = `<p style="font-size:12.5px;font-weight:700;color:${titleColor};margin:0;line-height:1.4;max-height:52.5px;overflow:hidden;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;word-break:break-word;overflow-wrap:anywhere;">${escapeHtml(text)}</p>`
          if (idx === 0) {
            return `
              <section style="display:inline-block;white-space:normal;vertical-align:top;width:116px;background:${colors.headingDecor};border-radius:10px;padding:12px;margin-right:8px;">
                <p style="font-size:9px;font-weight:700;color:${firstCardSub};letter-spacing:1px;margin:0 0 5px;">${indicator}</p>
                ${titleHtml}
              </section>
            `
          }
          return `
            <section style="display:inline-block;white-space:normal;vertical-align:top;width:116px;background:${colors.bg};border:1px solid ${hexToRgba(colors.headingDecor, 0.2)};border-radius:10px;padding:12px;margin-right:8px;">
              <p style="font-size:9px;font-weight:700;color:${ctx.theme.textMuted};letter-spacing:1px;margin:0 0 5px;">${indicator}</p>
              ${titleHtml}
            </section>
          `
        })
        .join('')

      const tocDecor = `<section style="width:72px;flex-shrink:0;">${ctx.motion.renderTocDecor(colors, ctx.animated)}</section>`

      return `
        <section style="margin:0 0 26px 0;max-width:100%;overflow:hidden;">
          <section style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;gap:8px;">
            <p style="font-size:10px;color:${ctx.theme.textMuted};margin:0;text-transform:uppercase;letter-spacing:1.4px;font-weight:700;">KNOWLEDGE MAP · ${headings.length} 张知识卡</p>
            ${tocDecor}
          </section>
          <section style="overflow-x:auto;white-space:nowrap;padding-bottom:4px;">
            ${cards}
          </section>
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
          ? `<span style="display:inline-flex;align-items:center;justify-content:center;background:${colors.tableAccent};color:${colors.headingDecor};border:1px solid ${hexToRgba(colors.headingDecor, 0.28)};font-size:13px;font-weight:800;font-family:Menlo,Monaco,Consolas,monospace;padding:3px 8px;border-radius:6px;flex-shrink:0;">${num}</span>`
          : `<span style="display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="display:block;"><g transform="rotate(-10 12 12)"><rect x="4" y="5" width="16" height="14" rx="2.5" fill="${colors.tableAccent}" stroke="${colors.headingDecor}" stroke-width="1.8"/><line x1="7" y1="9.5" x2="14" y2="9.5" stroke="${colors.headingDecor}" stroke-width="1.8" stroke-linecap="round"/><line x1="7" y1="13" x2="17" y2="13" stroke="${colors.headingDecor}" stroke-width="1.4" stroke-linecap="round" opacity="0.7"/><line x1="7" y1="16" x2="13" y2="16" stroke="${colors.headingDecor}" stroke-width="1.4" stroke-linecap="round" opacity="0.7"/><circle cx="17" cy="9.5" r="1.2" fill="${colors.headingDecor}"/></g></svg></span>`

      return `
        <section style="margin:${marginTop} 0 ${m.h2MarginBottom} 0;max-width:100%;overflow:hidden;box-sizing:border-box;">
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
          ? `<span style="flex-shrink:0;padding:1px 7px;border-radius:5px;background:${colors.tableAccent};color:${colors.headingDecor};font-family:Menlo,Monaco,Consolas,monospace;font-size:${Math.max(11, fontSize - 2)}px;font-weight:700;">${h2Index}.${h3Index}</span>`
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
          <span style="display:inline-block;padding:1px 7px;border-radius:4px;background:${colors.tableAccent};color:${colors.headingDecor};font-size:${Math.max(11, fontSize - 2)}px;font-weight:700;flex-shrink:0;">要点</span>
          <h4 style="margin:0;font-size:${fontSize}px;font-weight:700;color:${colors.heading};line-height:1.45;flex:1;min-width:0;word-break:break-word;">${content}</h4>
        </section>
      `
    },

    renderStrong(content: string, ctx: RenderContext): string {
      const { colors } = ctx
      return `<strong style="font-weight:700;color:${colors.strong};">${content}</strong>`
    },

    renderInlineCode(text: string, ctx: RenderContext): string {
      const { colors, fontSize } = ctx
      return `<span style="padding:2px 6px;margin:0 2px;border-radius:5px;background:${colors.inlineCodeBg};color:${colors.inlineCodeText};font-family:Menlo,Monaco,Consolas,monospace;font-size:${Math.max(12, fontSize - 2)}px;font-weight:600;">${escapeHtml(text)}</span>`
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
        <section style="margin:18px 0;border-radius:10px;overflow:hidden;background:${colors.inlineCodeBg};border:1px solid ${hexToRgba(colors.headingDecor, 0.22)};box-shadow:0 4px 16px -8px ${hexToRgba(colors.inlineCodeText, 0.16)};">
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
          const marker = ordered
            ? `<span style="display:inline-flex;align-items:center;justify-content:center;min-width:19px;height:19px;border-radius:5px;background:${colors.tableAccent};color:${colors.listMarker};font-size:11px;font-weight:800;font-family:Menlo,Monaco,Consolas,monospace;margin-right:8px;margin-top:4px;flex-shrink:0;">${start + idx}</span>`
            : `<span style="width:6px;height:6px;border-radius:50%;background:${colors.listMarker};margin-right:10px;margin-top:${Math.round(fontSize * 0.72)}px;flex-shrink:0;display:inline-block;"></span>`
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
      const borderCol = hexToRgba(colors.headingDecor, 0.16)
      const headerCells = headers
        .map(
          (cell) =>
            `<th style="padding:10px 12px;border:none;border-bottom:1.5px solid ${hexToRgba(colors.headingDecor, 0.28)};background:${colors.tableAccent};color:${colors.heading};font-weight:700;text-align:${cell.align || 'left'};font-size:${fontSize - 1}px;">${cell.html}</th>`
        )
        .join('')
      const rowsHtml = rows
        .map((row, rIdx) => {
          const isLast = rIdx === rows.length - 1
          const rowBg = rIdx % 2 === 1 ? hexToRgba(colors.tableAccent, 0.45) : 'transparent'
          const borderBottom = isLast ? 'none' : `1px solid ${borderCol}`
          const cells = row
            .map(
              (cell) =>
                `<td style="padding:9px 12px;border:none;border-bottom:${borderBottom};background:${rowBg};color:${theme.text};text-align:${cell.align || 'left'};font-size:${fontSize - 1}px;">${cell.html}</td>`
            )
            .join('')
          return `<tr>${cells}</tr>`
        })
        .join('')

      return `<section style="margin:18px 0;border:1px solid ${borderCol};border-radius:10px;overflow:hidden;"><section style="overflow-x:auto;"><table style="width:100%;margin:0;border-collapse:collapse;border-spacing:0;"><thead><tr>${headerCells}</tr></thead><tbody>${rowsHtml}</tbody></table></section></section>`
    },

    renderBlockquote(content: string, ctx: RenderContext): string {
      const { theme, colors, fontSize, motion, animated } = ctx
      const bg = hexToRgba(colors.blockquoteAccent, 0.05)
      const decor = motion.renderBlockquoteDecor(colors, animated)
      const decorHtml = decor
        ? `<section style="display:flex;justify-content:flex-start;margin-bottom:6px;line-height:0;"><section style="width:28px;">${decor}</section></section>`
        : ''
      return `
        <section style="margin:14px 0;padding:12px 16px;background:${bg};border:1px solid ${hexToRgba(colors.blockquoteAccent, 0.2)};border-left:4px solid ${colors.blockquoteAccent};border-radius:8px;color:${theme.text};font-size:${Math.max(13, fontSize - 1)}px;line-height:1.65;">
          ${decorHtml}
          ${content}
        </section>
      `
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
          <section style="background:${colors.tableAccent};border-radius:12px;padding:6px;border:1px solid ${hexToRgba(colors.headingDecor, 0.2)};box-shadow:0 4px 12px -2px ${hexToRgba(colors.headingDecor, 0.12)};">
            <img src="${escapeHtml(href)}" alt="${escapeHtml(text)}" style="max-width:100%;height:auto;border-radius:8px;display:block;margin:0 auto;" />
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
      const avatar = meta.avatar.trim() || DEFAULT_ARTICLE_META.avatar
      const avatarHtml = avatar
        ? `<img src="${escapeHtml(avatar)}" alt="${escapeHtml(authorName)}" style="width:36px;height:36px;border-radius:50%;object-fit:cover;border:1.5px solid ${hexToRgba(colors.headingDecor, 0.35)};flex-shrink:0;" />`
        : ''
      const endingDecor = motion.renderEndingDecor(colors, animated)
      const bodyHtml = formatEndingHtml(ending, authorName, colors.headingDecor)

      return `
        <section style="margin:28px 0 8px 0;padding:16px 18px;background:${colors.tableAccent};border:1px solid ${hexToRgba(colors.headingDecor, 0.22)};border-top:3px solid ${colors.headingDecor};border-radius:12px;">
          <section style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;">
            <span style="font-size:10px;font-weight:800;letter-spacing:1.8px;color:${colors.headingDecor};text-transform:uppercase;">ABOUT · 作者</span>
            <section style="flex-shrink:0;">${endingDecor}</section>
          </section>
          ${avatarHtml ? `<section style="display:flex;align-items:center;gap:10px;margin-bottom:10px;">${avatarHtml}<section><p style="margin:0;font-size:13px;font-weight:800;color:${colors.heading};">${escapeHtml(authorName)}</p>${dateStr ? `<p style="margin:2px 0 0;font-size:11px;color:${theme.textMuted};">${escapeHtml(dateStr)}</p>` : ''}</section></section>` : ''}
          <p style="margin:0;font-size:13.5px;line-height:1.8;color:${theme.text};">${bodyHtml}</p>
        </section>
      `
    }
  }
}
