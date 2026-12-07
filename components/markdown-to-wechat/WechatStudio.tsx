'use client'

import { useCallback, useMemo, useSyncExternalStore } from 'react'
import { EditorPanel } from './EditorPanel'
import { PreviewPanel } from './PreviewPanel'
import { renderWechatArticle } from './engine/renderer'
import { WECHAT_THEMES } from './engine/themes'
import { DEFAULT_ARTICLE_META, SAMPLE_MARKDOWN } from './engine/tokens'
import { ArticleMeta, CustomColors, FontSizeOption, HeadingNumbering, MotionId, MotionLevel, PreviewWidth, RenderOptions, ThemeId } from './engine/types'
import { exportHtmlFile } from './engine/wechat-inline'

const STORAGE_KEY = 'weiz-tools:wechat-layout-draft-v5'

interface DraftState {
  markdown: string
  meta: ArticleMeta
  themeId: ThemeId
  motionId: MotionId
  motionLevel: MotionLevel
  animated: boolean
  headingNumbering: HeadingNumbering
  paletteId: string
  customColors: CustomColors
  fontSize: FontSizeOption
  previewWidth: PreviewWidth
}

const DEFAULT_DRAFT: DraftState = {
  markdown: SAMPLE_MARKDOWN,
  meta: DEFAULT_ARTICLE_META,
  themeId: 'knowledge-card',
  motionId: 'meridian-grid',
  motionLevel: 4,
  animated: true,
  headingNumbering: 'numeric',
  paletteId: 'default',
  customColors: {},
  fontSize: 15,
  previewWidth: 'auto'
}

let cachedDraft: DraftState | null = null
const draftListeners = new Set<() => void>()

function loadDraftFromStorage(): DraftState {
  const fallback: DraftState = {
    ...DEFAULT_DRAFT,
    meta: {
      ...DEFAULT_DRAFT.meta,
      date: new Date().toISOString().slice(0, 7)
    }
  }
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (!saved) return fallback
    const parsed = JSON.parse(saved) as Partial<DraftState> & { author?: string }
    const mergedMeta: ArticleMeta = {
      ...DEFAULT_ARTICLE_META,
      ...(parsed.meta || {}),
      ...(parsed.author && !parsed.meta?.author ? { author: parsed.author } : {})
    }
    const migratedThemeId =
      (parsed.themeId as string) === 'game-clear'
        ? 'cyberpunk'
        : (parsed.themeId as string) === 'tech-brief'
          ? 'swimming-pool'
          : (parsed.themeId as string) === 'ink-scroll'
            ? 'ink-landscape'
            : (parsed.themeId as string) === 'book-notes'
              ? 'travel-postcard'
              : parsed.themeId
    const validThemeId = WECHAT_THEMES.some((t) => t.id === migratedThemeId) ? migratedThemeId : DEFAULT_DRAFT.themeId
    const migratedMotionLevel: MotionLevel =
      parsed.motionLevel && [1, 2, 3, 4].includes(parsed.motionLevel) ? parsed.motionLevel : parsed.animated === false ? 3 : 4
    return {
      ...DEFAULT_DRAFT,
      ...parsed,
      themeId: validThemeId as ThemeId,
      motionLevel: migratedMotionLevel,
      animated: migratedMotionLevel === 4,
      headingNumbering: parsed.headingNumbering || DEFAULT_DRAFT.headingNumbering,
      meta: {
        ...mergedMeta,
        date: parsed.meta?.date ?? new Date().toISOString().slice(0, 7)
      }
    }
  } catch {
    return fallback
  }
}

function getDraftSnapshot(): DraftState {
  if (!cachedDraft) {
    cachedDraft = loadDraftFromStorage()
  }
  return cachedDraft
}

function getDraftServerSnapshot(): DraftState {
  return DEFAULT_DRAFT
}

function subscribeDraft(listener: () => void): () => void {
  draftListeners.add(listener)
  return () => {
    draftListeners.delete(listener)
  }
}

function updateDraft(updater: (prev: DraftState) => DraftState) {
  const next = updater(getDraftSnapshot())
  cachedDraft = next
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  } catch {
    // ignore storage errors
  }
  draftListeners.forEach((listener) => listener())
}

export function WechatStudio() {
  const draft = useSyncExternalStore(subscribeDraft, getDraftSnapshot, getDraftServerSnapshot)
  const setDraft = useCallback((updater: (prev: DraftState) => DraftState) => {
    updateDraft(updater)
  }, [])

  const renderOptions: RenderOptions = useMemo(
    () => ({
      themeId: draft.themeId,
      motionId: draft.motionId,
      motionLevel: draft.motionLevel,
      animated: draft.motionLevel === 4,
      headingNumbering: draft.headingNumbering,
      paletteId: draft.paletteId,
      customColors: draft.customColors,
      fontSize: draft.fontSize,
      meta: draft.meta
    }),
    [draft.themeId, draft.motionId, draft.motionLevel, draft.headingNumbering, draft.paletteId, draft.customColors, draft.fontSize, draft.meta]
  )

  const rendered = useMemo(() => renderWechatArticle(draft.markdown, renderOptions), [draft.markdown, renderOptions])

  return (
    <div className='grid h-full min-h-0 grid-cols-1 grid-rows-[minmax(0,1fr)_minmax(0,1fr)] lg:grid-cols-2 lg:grid-rows-[minmax(0,1fr)] overflow-hidden bg-background'>
      <EditorPanel
        markdown={draft.markdown}
        meta={draft.meta}
        themeId={draft.themeId}
        motionId={draft.motionId}
        motionLevel={draft.motionLevel}
        headingNumbering={draft.headingNumbering}
        paletteId={draft.paletteId}
        customColors={draft.customColors}
        fontSize={draft.fontSize}
        wordCount={rendered.wordCount}
        readingMinutes={rendered.readingMinutes}
        onMarkdownChange={(markdown) => setDraft((prev) => ({ ...prev, markdown }))}
        onMetaChange={(meta) => setDraft((prev) => ({ ...prev, meta }))}
        onThemeChange={(themeId) => setDraft((prev) => ({ ...prev, themeId }))}
        onMotionChange={(motionId) => setDraft((prev) => ({ ...prev, motionId }))}
        onMotionLevelChange={(motionLevel) => setDraft((prev) => ({ ...prev, motionLevel, animated: motionLevel === 4 }))}
        onHeadingNumberingChange={(headingNumbering) => setDraft((prev) => ({ ...prev, headingNumbering }))}
        onPaletteChange={(paletteId) => setDraft((prev) => ({ ...prev, paletteId }))}
        onCustomColorsChange={(customColors) => setDraft((prev) => ({ ...prev, customColors }))}
        onFontSizeChange={(fontSize) => setDraft((prev) => ({ ...prev, fontSize }))}
        onLoadSample={() => setDraft((prev) => ({ ...prev, markdown: SAMPLE_MARKDOWN }))}
        onClear={() => setDraft((prev) => ({ ...prev, markdown: '' }))}
        onExportHtml={() => exportHtmlFile(rendered.html)}
      />

      <PreviewPanel
        html={rendered.html}
        bgColor={rendered.bgColor}
        issues={rendered.issues}
        previewWidth={draft.previewWidth}
        onPreviewWidthChange={(previewWidth) => setDraft((prev) => ({ ...prev, previewWidth }))}
        markdown={draft.markdown}
        articleTitle={rendered.title}
        renderOptions={renderOptions}
      />
    </div>
  )
}
