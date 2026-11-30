import { MotionPreset, PaletteColors } from '../types'
import {
  bannerFrameHtml,
  flowTrailSvg,
  imagePlaceholderHtml,
  pulseAnim,
  resolveMotionColors,
  sectionBadgeHtml,
  swayAnim,
  tailFrameHtml,
  translateAnim
} from './helpers'

function leafMotif(
  cx: number,
  cy: number,
  scale: number,
  angle: number,
  primary: string,
  primaryMid: string,
  accent: string,
  animated: boolean,
  swayDeg = 7,
  dur = '4.4s',
  begin = '0s'
): string {
  const sway = swayAnim(`-${swayDeg} 0 0;${swayDeg} 0 0;-${swayDeg} 0 0`, dur, animated, begin)
  const fillCol = swayDeg > 6 ? accent : primary
  return `
    <g transform="translate(${cx} ${cy}) rotate(${angle}) scale(${scale})">
      <g>
        <path d="M-12 0Q-16 1 -19 3" fill="none" stroke="${primary}" stroke-width="1.2" stroke-linecap="round"/>
        <path d="M-12 0C-5 -8 6 -8 13 0C6 8 -5 8 -12 0Z" fill="${fillCol}" fill-opacity="0.14" stroke="${primary}" stroke-width="1.25" stroke-linejoin="round"/>
        <path d="M-11 0H10M-3 0L2 -3.8M-1 0L4 3.5" fill="none" stroke="${primaryMid}" stroke-width="0.9" stroke-linecap="round"/>
        <circle cx="-2" cy="0" r="1.25" fill="${accent}"/>
        ${sway}
      </g>
    </g>
  `
}

function branchWithLeaves(
  cx: number,
  cy: number,
  scale: number,
  primary: string,
  primaryMid: string,
  accent: string,
  animated: boolean
): string {
  const branchSway = swayAnim('-3 -20 7;3 -20 7;-3 -20 7', '5.4s', animated)
  const leafSway1 = swayAnim('-3 -11 -5;3 -11 -5;-3 -11 -5', '4.4s', animated, '0.2s')
  const leafSway2 = swayAnim('3 9 -10;-3 9 -10;3 9 -10', '4.9s', animated, '0.7s')
  const leafSway3 = swayAnim('-3 16 4;3 16 4;-3 16 4', '4.6s', animated, '1.1s')
  const leafSway4 = swayAnim('2.5 22 -7;-2.5 22 -7;2.5 22 -7', '5.1s', animated, '0.4s')
  return `
    <g transform="translate(${cx} ${cy}) scale(${scale})">
      <g>
        <path d="M-22 7C-8 5 6 0 22 -7" fill="none" stroke="${primary}" stroke-width="1.3" stroke-linecap="round"/>
        <path d="M-6 3Q-9 -1 -11 -5M6 -1Q8 -6 9 -10M9 -2Q13 1 16 4" fill="none" stroke="${primaryMid}" stroke-width="1" stroke-linecap="round"/>
        <g>
          <path d="M-11 -5C-15 -10 -13 -16 -7 -16C-5 -11 -6 -7 -11 -5Z" fill="${primary}" fill-opacity="0.14" stroke="${primary}" stroke-width="1.1" stroke-linejoin="round"/>
          <path d="M-10.5 -6L-7.8 -14" fill="none" stroke="${primaryMid}" stroke-width="0.75" stroke-linecap="round"/>
          ${leafSway1}
        </g>
        <g>
          <path d="M9 -10C10 -16 16 -18 19 -13C17 -8 13 -8 9 -10Z" fill="${accent}" fill-opacity="0.18" stroke="${primary}" stroke-width="1.1" stroke-linejoin="round"/>
          <path d="M10 -10.5L17 -12.8" fill="none" stroke="${primaryMid}" stroke-width="0.75" stroke-linecap="round"/>
          ${leafSway2}
        </g>
        <g>
          <path d="M16 4C22 2 26 6 24 11C19 11 16 8 16 4Z" fill="${primary}" fill-opacity="0.12" stroke="${primaryMid}" stroke-width="1.05" stroke-linejoin="round"/>
          <path d="M17 4.5L22.5 9.2" fill="none" stroke="${primaryMid}" stroke-width="0.75" stroke-linecap="round"/>
          ${leafSway3}
        </g>
        <g>
          <path d="M22 -7C25 -12 31 -12 33 -7C29 -3 25 -4 22 -7Z" fill="${primary}" fill-opacity="0.14" stroke="${primary}" stroke-width="1.05" stroke-linejoin="round"/>
          ${leafSway4}
        </g>
        ${branchSway}
      </g>
    </g>
  `
}

function renderTocSvg(colors: PaletteColors, animated: boolean): string {
  const { primary, primarySoft, primaryMid, accent } = resolveMotionColors(colors)
  return `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 84 32" width="100%" style="display:block;width:100%;height:auto;max-width:100%;">
      <path d="M10 26Q42 21 74 26" fill="none" stroke="${primarySoft}" stroke-width="0.9" stroke-linecap="round"/>
      ${branchWithLeaves(42, 16, 0.72, primary, primaryMid, accent, animated)}
    </svg>
  `
}

function renderPlaceholderSvg(colors: PaletteColors, animated: boolean): string {
  const { primary, primarySoft, primaryMid, accent } = resolveMotionColors(colors)
  const items = [
    { cx: 36, staticY: 28, scale: 0.72, rot: -28, fill: primary, dur: '4.6s', begin: '0s', dx: 6 },
    { cx: 62, staticY: 52, scale: 0.88, rot: 22, fill: accent, dur: '5.0s', begin: '1.1s', dx: -7 },
    { cx: 84, staticY: 36, scale: 0.66, rot: -18, fill: primaryMid, dur: '4.2s', begin: '2.2s', dx: 5 },
    { cx: 106, staticY: 60, scale: 0.92, rot: 30, fill: primary, dur: '5.2s', begin: '0.6s', dx: -6 },
    { cx: 128, staticY: 42, scale: 0.75, rot: -34, fill: accent, dur: '4.8s', begin: '1.7s', dx: 7 }
  ]
  const fallingLeaves = items
    .map(({ cx, staticY, scale, rot, fill, dur, begin, dx }) => {
      const fallAnim = animated
        ? `<animateTransform attributeName="transform" type="translate" values="0 0;${dx} 22;${-dx} 44;${Math.round(dx * 0.6)} 66" dur="${dur}" begin="${begin}" repeatCount="indefinite" additive="sum"/><animate attributeName="opacity" values="0;0.92;0.88;0" keyTimes="0;0.15;0.78;1" dur="${dur}" begin="${begin}" repeatCount="indefinite"/>`
        : ''
      const sway = swayAnim('-10 0 0;10 0 0;-10 0 0', '2.8s', animated, begin)
      const baseY = animated ? 12 : staticY
      return `
        <g transform="translate(${cx} ${baseY})" opacity="${animated ? 0 : 0.88}">
          ${fallAnim}
          <g transform="rotate(${rot}) scale(${scale})">
            <g>
              <path d="M-11 0Q-14 1 -16 2.5" fill="none" stroke="${primary}" stroke-width="1.1" stroke-linecap="round"/>
              <path d="M-11 0C-4 -7 5 -7 12 0C5 7 -4 7 -11 0Z" fill="${fill}" fill-opacity="0.18" stroke="${primary}" stroke-width="1.2" stroke-linejoin="round"/>
              <path d="M-10 0H9M-2 0L2 -3M0 0L4 2.8" fill="none" stroke="${primaryMid}" stroke-width="0.85" stroke-linecap="round"/>
              ${sway}
            </g>
          </g>
        </g>
      `
    })
    .join('')
  return `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 110" width="100%" style="display:block;width:100%;height:auto;max-width:100%;">
      <path d="M20 88Q80 80 140 88" fill="none" stroke="${primarySoft}" stroke-width="1" stroke-linecap="round"/>
      ${fallingLeaves}
    </svg>
  `
}

export const fallingLeavesMotion: MotionPreset = {
  id: 'falling-leaves',
  name: '落叶缤纷',

  renderBannerMotion(colors: PaletteColors, animated: boolean): string {
    const { primary, primaryMid, accent } = resolveMotionColors(colors)
    const breeze = 'M36 56C160 40 280 68 410 50C530 34 625 60 714 46'
    const drift = translateAnim('0 0;18 -4;0 0', '6.4s', animated)
    return `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 750 84" width="100%" style="display:block;width:100%;height:auto;max-width:100%;">
        ${flowTrailSvg(breeze, primary, 1.65, '84 820', -904, '5s', animated)}
        ${branchWithLeaves(132, 42, 1.05, primary, primaryMid, accent, animated)}
        <g>
          ${leafMotif(594, 38, 0.92, -18, primary, primaryMid, accent, animated, 7, '4.6s')}
          ${leafMotif(634, 48, 0.72, 22, primary, primaryMid, accent, animated, 8, '5.2s', '0.7s')}
          ${drift}
        </g>
      </svg>
    `
  },

  renderBannerFrame(innerHtml: string, colors: PaletteColors, animated: boolean): string {
    const { primary, primaryMid, accent } = resolveMotionColors(colors)
    const badge = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 56" width="100%" style="display:block;width:100%;height:auto;max-width:100%;">
        ${leafMotif(22, 21, 0.92, -26, primary, primaryMid, accent, animated, 7, '4.4s')}
        ${leafMotif(36, 36, 0.74, 20, primary, primaryMid, accent, animated, 8, '5s', '0.8s')}
      </svg>
    `
    return bannerFrameHtml(innerHtml, colors, badge, this.renderBannerMotion(colors, animated), animated)
  },

  renderTocDecor(colors: PaletteColors, animated: boolean): string {
    return renderTocSvg(colors, animated)
  },

  renderSectionBadge(colors: PaletteColors, animated: boolean): string {
    const { primary } = resolveMotionColors(colors)
    const lineSvg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 12" width="100%" style="display:block;flex:1;min-width:0;width:100%;height:12px;">
        <path d="M0 6C30 2 60 10 90 6C120 2 150 10 178 6" fill="none" stroke="${primary}" stroke-width="1.1" stroke-dasharray="3 4" opacity="0.6"/>
      </svg>
    `
    const spacerSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 40" width="100%" style="display:block;width:100%;height:auto;max-width:100%;"></svg>`
    return sectionBadgeHtml(spacerSvg, colors, animated, lineSvg)
  },

  renderSectionRail(colors: PaletteColors, animated: boolean, index: number): string {
    const { primary, primaryMid, accent } = resolveMotionColors(colors)
    const dur = `${(4.8 + ((index - 1) % 3) * 0.5).toFixed(1)}s`
    const railLeaves = [
      { x: 598, y: 56, rot: -28, fill: primary, op: 0.22, delay: '0s' },
      { x: 615, y: 44, rot: -64, fill: primary, op: 0.2, delay: '0.4s' },
      { x: 622, y: 28, rot: -108, fill: primaryMid, op: 0.24, delay: '0.8s' },
      { x: 607, y: 14, rot: 152, fill: primary, op: 0.2, delay: '1.2s' },
      { x: 584, y: 12, rot: 180, fill: accent, op: 0.34, delay: '1.6s' }
    ]
      .map(({ x, y, rot, fill, op, delay }) => {
        const sway = swayAnim('-4 0 0;4 0 0;-4 0 0', '4.4s', animated, delay)
        return `
          <g transform="translate(${x} ${y}) rotate(${rot})">
            <g>
              <path d="M0 0C4 -3.5 9 -3.5 13 0C9 3.5 4 3.5 0 0Z" fill="${fill}" fill-opacity="${op}" stroke="${primary}" stroke-width="1" stroke-linejoin="round"/>
              <path d="M1 0H10" fill="none" stroke="${primaryMid}" stroke-width="0.75" stroke-linecap="round"/>
              ${sway}
            </g>
          </g>
        `
      })
      .join('')
    return `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 66" width="100%" style="display:block;width:100%;height:auto;max-width:100%;margin-top:-30px;position:relative;z-index:1;pointer-events:none;">
        ${flowTrailSvg('M4 60H580', primary, 1.55, '84 660', -744, dur, animated)}
        <path d="M580 60C608 60 626 44 624 27C622 10 604 7 584 12" fill="none" stroke="${primary}" stroke-width="1.15" stroke-linecap="round"/>
        ${railLeaves}
      </svg>
    `
  },

  renderImagePlaceholder(caption: string, ratio: string, colors: PaletteColors, animated: boolean): string {
    return imagePlaceholderHtml(renderPlaceholderSvg(colors, animated), this.name, caption, ratio, colors)
  },

  renderBlockquoteDecor(colors: PaletteColors, animated: boolean): string {
    const { primary, primaryMid, accent } = resolveMotionColors(colors)
    return `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 24" width="36" style="display:block;height:auto;max-width:100%;">
        ${leafMotif(13, 10, 0.68, -24, primary, primaryMid, accent, animated, 6, '4.4s')}
        ${leafMotif(25, 15, 0.54, 22, primary, primaryMid, accent, animated, 7, '5s', '0.6s')}
      </svg>
    `
  },

  renderH3Marker(colors: PaletteColors, animated: boolean): string {
    const { primary, primaryMid, accent } = resolveMotionColors(colors)
    return `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 14" width="14" style="display:block;height:auto;max-width:100%;">
        <g transform="translate(7 7) rotate(-28)">
          <path d="M-4.5 0Q-5.8 0.4 -6.6 1.2" fill="none" stroke="${primary}" stroke-width="1" stroke-linecap="round"/>
          <path d="M-4.5 0C-1.5 -3.6 2.5 -3.6 5.5 0C2.5 3.6 -1.5 3.6 -4.5 0Z" fill="${accent}" fill-opacity="0.22" stroke="${primary}" stroke-width="1.1" stroke-linejoin="round"/>
          <path d="M-3.5 0H3.8" fill="none" stroke="${primaryMid}" stroke-width="0.75" stroke-linecap="round"/>
          ${swayAnim('-5 0 0;5 0 0;-5 0 0', '4.2s', animated)}
        </g>
      </svg>
    `
  },

  renderEndingDecor(colors: PaletteColors, animated: boolean): string {
    const { primary, primaryMid, accent } = resolveMotionColors(colors)
    const sway = swayAnim('-2.5 8 24;2.5 8 24;-2.5 8 24', '5.2s', animated)
    const leaves = [
      { x: 17, y: 17, rot: -125, scale: 0.85, fill: primary, op: 0.16, delay: '0s' },
      { x: 23, y: 15, rot: 34, scale: 0.78, fill: primaryMid, op: 0.16, delay: '0.5s' },
      { x: 29, y: 12, rot: -52, scale: 0.85, fill: primary, op: 0.18, delay: '1s' },
      { x: 36, y: 9, rot: -16, scale: 0.88, fill: accent, op: 0.28, delay: '1.5s' }
    ]
      .map(({ x, y, rot, scale, fill, op, delay }) => {
        const leafSway = swayAnim('-3.5 0 0;3.5 0 0;-3.5 0 0', '4.2s', animated, delay)
        return `
          <g transform="translate(${x} ${y}) rotate(${rot}) scale(${scale})">
            <g>
              <path d="M0 0C3.5 -3.5 8.5 -3.5 12 0C8.5 3.5 3.5 3.5 0 0Z" fill="${fill}" fill-opacity="${op}" stroke="${primary}" stroke-width="1.05" stroke-linejoin="round"/>
              <path d="M1 0H9.5" fill="none" stroke="${primaryMid}" stroke-width="0.75" stroke-linecap="round"/>
              ${leafSway}
            </g>
          </g>
        `
      })
      .join('')
    return `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 28" width="48" style="display:block;height:auto;max-width:100%;">
        <g transform="translate(48 0) scale(-1 1)">
          <g>
            <path d="M8 24C16 20 26 14 36 9" fill="none" stroke="${primary}" stroke-width="1.2" stroke-linecap="round"/>
            ${leaves}
            ${sway}
          </g>
        </g>
      </svg>
    `
  },

  renderCodeBadge(colors: PaletteColors, animated: boolean): string {
    const { primary, primaryMid, accent } = resolveMotionColors(colors)
    return `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" style="display:block;height:auto;max-width:100%;">
        <g transform="translate(9 9) rotate(-22)">
          <path d="M-6 0Q-7.5 0.5 -8.5 1.5" fill="none" stroke="${primary}" stroke-width="1.05" stroke-linecap="round"/>
          <path d="M-6 0C-2.5 -4 3 -4 6.5 0C3 4 -2.5 4 -6 0Z" fill="${accent}" fill-opacity="0.22" stroke="${primary}" stroke-width="1.1" stroke-linejoin="round"/>
          <path d="M-5 0H4.5" fill="none" stroke="${primaryMid}" stroke-width="0.8" stroke-linecap="round"/>
          ${pulseAnim('opacity', '0.95;0.2;0.95', '2.8s', animated)}
        </g>
      </svg>
    `
  },

  renderDivider(colors: PaletteColors, animated: boolean): string {
    const { primary, primaryMid, accent } = resolveMotionColors(colors)
    const d = 'M20 9C160 4 240 13 320 8C400 3 480 12 620 8'
    return `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 16" width="100%" style="display:block;width:100%;height:auto;max-width:100%;">
        ${flowTrailSvg(d, primary, 1.5, '72 700', -772, '4.8s', animated)}
        ${leafMotif(320, 8, 0.56, -10, primary, primaryMid, accent, animated, 5, '4.2s')}
      </svg>
    `
  },

  renderTail(colors: PaletteColors, animated: boolean, label = 'END · 继续阅读'): string {
    const { primary, primarySoft, primaryMid, accent } = resolveMotionColors(colors)
    const drift = translateAnim('0 0;8 4;0 0', '5.4s', animated)
    const leftSvg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 84" width="100%" style="display:block;width:100%;height:auto;max-width:100%;">
        <path d="M16 58Q88 48 182 58" fill="none" stroke="${primarySoft}" stroke-width="0.95"/>
        ${branchWithLeaves(92, 40, 1.12, primary, primaryMid, accent, animated)}
      </svg>
    `
    const rightSvg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 84" width="100%" style="display:block;width:100%;height:auto;max-width:100%;">
        <path d="M18 58Q112 48 184 58" fill="none" stroke="${primarySoft}" stroke-width="0.95"/>
        <g>
          ${leafMotif(96, 36, 0.95, -24, primary, primaryMid, accent, animated, 8, '4.4s')}
          ${leafMotif(132, 46, 0.72, 18, primary, primaryMid, accent, animated, 7, '5s', '0.7s')}
          ${drift}
        </g>
      </svg>
    `
    const count = 27
    const durSec = 5.4
    const dur = `${durSec.toFixed(1)}s`
    const chainLeaves = Array.from({ length: count }, (_, i) => {
      const cx = 37 + i * 26
      const fillCol = i % 4 === 1 ? accent : primary
      const begin = `${((durSec / count) * i).toFixed(2)}s`
      const anim = animated
        ? `<animate attributeName="opacity" values="0.32;0.98;0.32;0.32" keyTimes="0;0.1;0.24;1" dur="${dur}" begin="${begin}" repeatCount="indefinite"/>`
        : ''
      return `
        <g transform="translate(${cx} 10)" opacity="${animated ? 0.32 : 0.72}">
          <path d="M-13 0H-10" stroke="${primaryMid}" stroke-width="1" stroke-linecap="round"/>
          <path d="M-10 0C-4 -5 6 -5 13 0C6 5 -4 5 -10 0Z" fill="${fillCol}" fill-opacity="0.18" stroke="${primary}" stroke-width="1" stroke-linejoin="round"/>
          <path d="M-9 0H10" stroke="${primaryMid}" stroke-width="0.75" stroke-linecap="round"/>
          ${anim}
        </g>
      `
    }).join('')
    const spineSvg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 750 20" width="100%" style="display:block;width:100%;height:auto;max-width:100%;">
        ${chainLeaves}
      </svg>
    `
    return tailFrameHtml(leftSvg, rightSvg, spineSvg, label, colors)
  }
}
