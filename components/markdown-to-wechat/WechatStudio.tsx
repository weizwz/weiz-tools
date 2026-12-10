'use client'

import { useCallback, useMemo, useSyncExternalStore } from 'react'
import { EditorPanel } from './EditorPanel'
import { PreviewPanel } from './PreviewPanel'
import { renderWechatArticle } from './engine/renderer'
import { WECHAT_THEMES } from './engine/themes'
import { DEFAULT_ARTICLE_META, DEFAULT_DECOR_MODULES, EMPTY_DECOR_MODULES, SAMPLE_MARKDOWN } from './engine/tokens'
import { ArticleMeta, CustomColors, DecorModules, FontSizeOption, HeadingNumbering, MotionId, PreviewWidth, RenderOptions, ThemeId } from './engine/types'
import { exportHtmlFile } from './engine/wechat-inline'

const STORAGE_KEY = 'weiz-tools:wechat-layout-draft-v5'

interface DraftState {
  markdown: string
  meta: ArticleMeta
  themeId: ThemeId
  motionId: MotionId
  decorModules: DecorModules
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
  decorModules: DEFAULT_DECOR_MODULES,
  animated: true,
  headingNumbering: 'numeric',
  paletteId: 'default',
  customColors: {},
  fontSize: 15,
  previewWidth: 'auto'
}

function migrateDecorState(parsed: Partial<DraftState> & { motionLevel?: number }): {
  decorModules: DecorModules
  animated: boolean
} {
  if (parsed.decorModules) {
    return {
      decorModules: { ...DEFAULT_DECOR_MODULES, ...parsed.decorModules },
      animated: parsed.animated !== false
    }
  }
  if (parsed.motionLevel === 1) {
    return { decorModules: { ...EMPTY_DECOR_MODULES }, animated: false }
  }
  if (parsed.motionLevel === 2) {
    return { decorModules: { ...DEFAULT_DECOR_MODULES, banner: false, tail: false }, animated: false }
  }
  if (parsed.motionLevel === 3) {
    return { decorModules: { ...DEFAULT_DECOR_MODULES }, animated: false }
  }
  return { decorModules: { ...DEFAULT_DECOR_MODULES }, animated: parsed.animated !== false }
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
    const migratedDecor = migrateDecorState(parsed as Partial<DraftState> & { motionLevel?: number })
    return {
      ...DEFAULT_DRAFT,
      ...parsed,
      themeId: validThemeId as ThemeId,
      decorModules: migratedDecor.decorModules,
      animated: migratedDecor.animated,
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
      decorModules: draft.decorModules,
      animated: draft.animated,
      headingNumbering: draft.headingNumbering,
      paletteId: draft.paletteId,
      customColors: draft.customColors,
      fontSize: draft.fontSize,
      meta: draft.meta
    }),
    [draft.themeId, draft.motionId, draft.decorModules, draft.animated, draft.headingNumbering, draft.paletteId, draft.customColors, draft.fontSize, draft.meta]
  )

  const rendered = useMemo(() => renderWechatArticle(draft.markdown, renderOptions), [draft.markdown, renderOptions])

  return (
    <div className='grid h-full min-h-0 grid-cols-1 grid-rows-[minmax(0,1fr)_minmax(0,1fr)] lg:grid-cols-2 lg:grid-rows-[minmax(0,1fr)] overflow-hidden bg-background'>
      <EditorPanel
        markdown={draft.markdown}
        meta={draft.meta}
        themeId={draft.themeId}
        motionId={draft.motionId}
        decorModules={draft.decorModules}
        animated={draft.animated}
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
        onDecorModulesChange={(decorModules) => setDraft((prev) => ({ ...prev, decorModules }))}
        onAnimatedChange={(animated) => setDraft((prev) => ({ ...prev, animated }))}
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
