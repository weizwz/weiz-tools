'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { Download, Loader2, Minus, Plus, RotateCcw, X } from 'lucide-react'
import {
  COVER_EXPORT_SCALE,
  COVER_LEFT_WIDTH,
  COVER_LOGICAL_HEIGHT,
  COVER_RIGHT_WIDTH,
  COVER_TOTAL_WIDTH,
  exportCoverToPng,
  extractFallbackTitle,
  renderCombinedCoverHtml,
  renderSquareCoverHtml,
  renderWideCoverHtml
} from './engine/cover'
import { RenderOptions } from './engine/types'

interface CoverExportModalProps {
  open: boolean
  onClose: () => void
  markdown: string
  articleTitle: string
  renderOptions: RenderOptions
}

interface ScaledHtmlPreviewProps {
  html: string
  logicalWidth: number
  logicalHeight: number
}

function ScaledHtmlPreview({ html, logicalWidth, logicalHeight }: ScaledHtmlPreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const updateScale = () => {
      const width = el.clientWidth
      if (width > 0) {
        setScale(width / logicalWidth)
      }
    }

    updateScale()
    const observer = new ResizeObserver(updateScale)
    observer.observe(el)
    return () => observer.disconnect()
  }, [logicalWidth])

  return (
    <div
      ref={containerRef}
      className='relative w-full overflow-hidden'
      style={{ height: `${Math.max(1, logicalHeight * scale)}px` }}
    >
      <div
        style={{
          width: `${logicalWidth}px`,
          height: `${logicalHeight}px`,
          transform: `scale(${scale})`,
          transformOrigin: 'top left'
        }}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  )
}

function clampDelta(val: number): number {
  return Math.max(-6, Math.min(10, val))
}

export function CoverExportModal({
  open,
  onClose,
  markdown,
  articleTitle,
  renderOptions
}: CoverExportModalProps) {
  const defaultTitle = useMemo(
    () => extractFallbackTitle(markdown, articleTitle),
    [markdown, articleTitle]
  )

  const [wideTitleOverride, setWideTitleOverride] = useState<string | null>(null)
  const [squareTitleOverride, setSquareTitleOverride] = useState<string | null>(null)
  const [wideFontDelta, setWideFontDelta] = useState(0)
  const [squareFontDelta, setSquareFontDelta] = useState(0)
  const [exporting, setExporting] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)

  const wideTitle = wideTitleOverride ?? defaultTitle
  const squareTitle = squareTitleOverride ?? defaultTitle

  useEffect(() => {
    if (!open) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !exporting) {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open, exporting, onClose])

  const wideHtml = useMemo(
    () => renderWideCoverHtml(wideTitle, renderOptions, wideFontDelta),
    [wideTitle, renderOptions, wideFontDelta]
  )

  const squareHtml = useMemo(
    () => renderSquareCoverHtml(squareTitle, renderOptions, squareFontDelta),
    [squareTitle, renderOptions, squareFontDelta]
  )

  const combinedHtml = useMemo(
    () => renderCombinedCoverHtml(wideTitle, squareTitle, renderOptions, wideFontDelta, squareFontDelta),
    [wideTitle, squareTitle, renderOptions, wideFontDelta, squareFontDelta]
  )

  if (!open) return null

  const handleReset = () => {
    setWideTitleOverride(null)
    setSquareTitleOverride(null)
    setWideFontDelta(0)
    setSquareFontDelta(0)
    setErrorMsg(null)
  }

  const handleDownload = async () => {
    if (exporting) return
    setExporting(true)
    setErrorMsg(null)
    try {
      const stamp = new Date().toISOString().slice(0, 10).replace(/-/g, '')
      await exportCoverToPng(combinedHtml, `wechat-cover-${stamp}.png`)
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : '导出封面失败，请重试')
    } finally {
      setExporting(false)
    }
  }

  const exportWidth = COVER_TOTAL_WIDTH * COVER_EXPORT_SCALE
  const exportHeight = COVER_LOGICAL_HEIGHT * COVER_EXPORT_SCALE

  return (
    <div
      className='fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[1px] animate-in fade-in-0 duration-150'
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && !exporting) {
          onClose()
        }
      }}
      role='dialog'
      aria-modal='true'
      aria-labelledby='cover-export-dialog-title'
    >
      <div className='flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-lg border border-border bg-card text-foreground shadow-sm animate-in zoom-in-95 duration-150'>
        {/* 顶栏 */}
        <div className='flex items-center justify-between border-b border-border px-4 py-3'>
          <div className='flex items-center gap-2.5'>
            <h2 id='cover-export-dialog-title' className='text-sm font-semibold text-foreground'>
              导出公众号封面
            </h2>
            <span className='rounded border border-border bg-secondary px-1.5 py-0.5 font-mono text-[11px] tabular-nums text-muted-foreground'>
              3.35:1 (2.35:1 + 1:1)
            </span>
          </div>
          <button
            type='button'
            onClick={onClose}
            disabled={exporting}
            className='inline-flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground transition-colors cursor-pointer disabled:opacity-50'
            aria-label='关闭弹窗'
          >
            <X className='h-4 w-4' />
          </button>
        </div>

        {/* 主体区 */}
        <div className='flex-1 overflow-y-auto divide-y divide-border'>
          {/* 3.35:1 拼接成品预览 */}
          <div className='p-4 space-y-2'>
            <div className='flex items-center justify-between text-xs'>
              <span className='font-medium text-foreground'>拼接成品预览</span>
              <span className='font-mono text-[11px] tabular-nums text-muted-foreground'>
                左侧 2.35:1 主图 · 右侧 1:1 转发卡片
              </span>
            </div>
            <div className='relative overflow-hidden rounded-md border border-border bg-background'>
              <ScaledHtmlPreview
                html={combinedHtml}
                logicalWidth={COVER_TOTAL_WIDTH}
                logicalHeight={COVER_LOGICAL_HEIGHT}
              />
              {/* 仅预览可见的裁切参考线（不进入导出图） */}
              <div
                aria-hidden='true'
                className='pointer-events-none absolute inset-y-0 border-l border-dashed border-main/70'
                style={{ left: `${(COVER_LEFT_WIDTH / COVER_TOTAL_WIDTH) * 100}%` }}
              />
            </div>
          </div>

          {/* 微信真实场景裁切预览 */}
          <div className='grid grid-cols-1 gap-4 bg-secondary/30 p-4 md:grid-cols-2'>
            {/* 2.35:1 场景 */}
            <div className='space-y-2'>
              <span className='block text-xs text-muted-foreground'>
                2.35:1（消息列表、看一看和账号主页）
              </span>
              <div className='rounded-lg border border-border bg-card p-2.5 space-y-2'>
                <div className='flex items-center gap-2'>
                  <span className='h-4 w-4 rounded-full bg-muted' />
                  <span className='h-2.5 w-20 rounded bg-muted' />
                </div>
                <div className='overflow-hidden rounded border border-border'>
                  <ScaledHtmlPreview
                    html={wideHtml}
                    logicalWidth={COVER_LEFT_WIDTH}
                    logicalHeight={COVER_LOGICAL_HEIGHT}
                  />
                </div>
              </div>
            </div>

            {/* 1:1 场景 */}
            <div className='space-y-2'>
              <span className='block text-xs text-muted-foreground'>1:1（转发卡片）</span>
              <div className='flex h-[calc(100%-1.5rem)] items-center rounded-lg border border-border bg-card p-3'>
                <div className='flex w-full flex-col gap-2.5'>
                  <div className='h-3 w-4/5 rounded bg-muted' />
                  <div className='flex items-end justify-between gap-3'>
                    <div className='flex-1 space-y-1.5'>
                      <div className='h-2.5 w-3/4 rounded bg-muted/80' />
                      <div className='h-2.5 w-1/2 rounded bg-muted/60' />
                    </div>
                    <div className='w-16 shrink-0 overflow-hidden rounded border border-border'>
                      <ScaledHtmlPreview
                        html={squareHtml}
                        logicalWidth={COVER_RIGHT_WIDTH}
                        logicalHeight={COVER_LOGICAL_HEIGHT}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 轻量文案与字号微调 */}
          <div className='p-4 space-y-3'>
            <div className='flex items-center justify-between'>
              <span className='text-xs font-medium text-foreground'>
                封面文案与字号微调（支持回车换行，不影响正文）
              </span>
              <button
                type='button'
                onClick={handleReset}
                className='inline-flex items-center gap-1 rounded-md border border-border bg-card px-2 py-1 text-[11px] text-muted-foreground hover:border-main/45 hover:text-foreground transition-colors cursor-pointer'
              >
                <RotateCcw className='h-3 w-3' />
                <span>重置默认</span>
              </button>
            </div>

            <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
              {/* 左侧 2.35:1 微调 */}
              <div className='space-y-2 rounded-md border border-border bg-background p-3'>
                <div className='flex items-center justify-between'>
                  <label htmlFor='wide-cover-title' className='text-xs font-medium text-foreground'>
                    主图（2.35:1）标题
                  </label>
                  <div className='flex items-center gap-1'>
                    <span className='text-[11px] text-muted-foreground mr-1'>字号</span>
                    <button
                      type='button'
                      onClick={() => setWideFontDelta((v) => clampDelta(v - 1))}
                      className='inline-flex h-6 w-6 items-center justify-center rounded border border-border bg-card text-muted-foreground hover:text-foreground cursor-pointer'
                      aria-label='减小主图字号'
                    >
                      <Minus className='h-3 w-3' />
                    </button>
                    <span className='w-8 text-center font-mono text-[11px] tabular-nums text-foreground'>
                      {wideFontDelta >= 0 ? `+${wideFontDelta}` : wideFontDelta}
                    </span>
                    <button
                      type='button'
                      onClick={() => setWideFontDelta((v) => clampDelta(v + 1))}
                      className='inline-flex h-6 w-6 items-center justify-center rounded border border-border bg-card text-muted-foreground hover:text-foreground cursor-pointer'
                      aria-label='增大主图字号'
                    >
                      <Plus className='h-3 w-3' />
                    </button>
                  </div>
                </div>
                <textarea
                  id='wide-cover-title'
                  rows={2}
                  value={wideTitle}
                  onChange={(e) => setWideTitleOverride(e.target.value)}
                  placeholder='输入 2.35:1 主图标题...'
                  className='w-full resize-none rounded-md border border-border bg-card px-2.5 py-1.5 text-xs text-foreground placeholder:text-muted-foreground focus:border-main focus:outline-none'
                />
              </div>

              {/* 右侧 1:1 微调 */}
              <div className='space-y-2 rounded-md border border-border bg-background p-3'>
                <div className='flex items-center justify-between'>
                  <label htmlFor='square-cover-title' className='text-xs font-medium text-foreground'>
                    转发卡片（1:1）标题
                  </label>
                  <div className='flex items-center gap-1'>
                    <span className='text-[11px] text-muted-foreground mr-1'>字号</span>
                    <button
                      type='button'
                      onClick={() => setSquareFontDelta((v) => clampDelta(v - 1))}
                      className='inline-flex h-6 w-6 items-center justify-center rounded border border-border bg-card text-muted-foreground hover:text-foreground cursor-pointer'
                      aria-label='减小转发卡片字号'
                    >
                      <Minus className='h-3 w-3' />
                    </button>
                    <span className='w-8 text-center font-mono text-[11px] tabular-nums text-foreground'>
                      {squareFontDelta >= 0 ? `+${squareFontDelta}` : squareFontDelta}
                    </span>
                    <button
                      type='button'
                      onClick={() => setSquareFontDelta((v) => clampDelta(v + 1))}
                      className='inline-flex h-6 w-6 items-center justify-center rounded border border-border bg-card text-muted-foreground hover:text-foreground cursor-pointer'
                      aria-label='增大转发卡片字号'
                    >
                      <Plus className='h-3 w-3' />
                    </button>
                  </div>
                </div>
                <textarea
                  id='square-cover-title'
                  rows={2}
                  value={squareTitle}
                  onChange={(e) => setSquareTitleOverride(e.target.value)}
                  placeholder='输入 1:1 转发卡片短标题...'
                  className='w-full resize-none rounded-md border border-border bg-card px-2.5 py-1.5 text-xs text-foreground placeholder:text-muted-foreground focus:border-main focus:outline-none'
                />
              </div>
            </div>
          </div>
        </div>

        {/* 底栏 */}
        <div className='flex flex-wrap items-center justify-between gap-2 border-t border-border bg-card px-4 py-3'>
          <div className='flex items-center gap-2 text-xs'>
            <span className='font-mono tabular-nums text-muted-foreground'>
              PNG · {exportWidth} × {exportHeight} px (3.35:1)
            </span>
            {errorMsg && <span className='text-red-500'>{errorMsg}</span>}
          </div>
          <div className='flex items-center gap-2'>
            <button
              type='button'
              onClick={onClose}
              disabled={exporting}
              className='rounded-md border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground hover:bg-muted transition-colors cursor-pointer disabled:opacity-50'
            >
              取消
            </button>
            <button
              type='button'
              onClick={handleDownload}
              disabled={exporting}
              className='inline-flex items-center gap-1.5 rounded-md bg-main px-3.5 py-1.5 text-xs font-medium text-white hover:bg-hover transition-colors cursor-pointer disabled:opacity-60'
            >
              {exporting ? (
                <Loader2 className='h-3.5 w-3.5 animate-spin' />
              ) : (
                <Download className='h-3.5 w-3.5' />
              )}
              <span>{exporting ? '正在生成...' : '下载 3.35:1 封面 (PNG)'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
