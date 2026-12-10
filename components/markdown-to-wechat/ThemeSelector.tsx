'use client'

import { useEffect, useRef, useState } from 'react'
import { Check, ChevronDown } from 'lucide-react'
import { MOTION_PRESETS } from './engine/motions'
import { WECHAT_THEMES } from './engine/themes'
import { DEFAULT_DECOR_MODULES, EMPTY_DECOR_MODULES } from './engine/tokens'
import { CustomColors, DecorModuleKey, DecorModules, FontSizeOption, HeadingNumbering, MotionId, ThemeId } from './engine/types'
import { PaletteMenu } from './PaletteMenu'

interface ThemeSelectorProps {
  themeId: ThemeId
  motionId: MotionId
  decorModules: DecorModules
  animated: boolean
  headingNumbering: HeadingNumbering
  paletteId: string
  customColors: CustomColors
  fontSize: FontSizeOption
  onThemeChange: (id: ThemeId) => void
  onMotionChange: (id: MotionId) => void
  onDecorModulesChange: (modules: DecorModules) => void
  onAnimatedChange: (animated: boolean) => void
  onHeadingNumberingChange: (mode: HeadingNumbering) => void
  onPaletteChange: (paletteId: string) => void
  onCustomColorsChange: (colors: CustomColors) => void
  onFontSizeChange: (size: FontSizeOption) => void
}

type OpenMenu = 'theme' | 'motion' | 'palette' | 'fontSize' | null

const FONT_SIZES: FontSizeOption[] = [14, 15, 16, 17]

const DECOR_MODULE_ITEMS: { key: DecorModuleKey; label: string }[] = [
  { key: 'banner', label: '顶部 Banner' },
  { key: 'toc', label: '目录导航' },
  { key: 'heading', label: '标题装饰' },
  { key: 'blockDecor', label: '引用/代码点缀' },
  { key: 'divider', label: '装饰分割线' },
  { key: 'tail', label: '文末尾注' }
]

export function ThemeSelector({
  themeId,
  motionId,
  decorModules,
  animated,
  headingNumbering,
  paletteId,
  customColors,
  fontSize,
  onThemeChange,
  onMotionChange,
  onDecorModulesChange,
  onAnimatedChange,
  onHeadingNumberingChange,
  onPaletteChange,
  onCustomColorsChange,
  onFontSizeChange
}: ThemeSelectorProps) {
  const [openMenu, setOpenMenu] = useState<OpenMenu>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const activeTheme = WECHAT_THEMES.find((t) => t.id === themeId) || WECHAT_THEMES[0]
  const activeMotion = MOTION_PRESETS.find((m) => m.id === motionId) || MOTION_PRESETS[0]
  const enabledCount = DECOR_MODULE_ITEMS.filter((item) => decorModules[item.key]).length
  const motionSummary = enabledCount === 0 ? '无' : `${activeMotion.name} · ${enabledCount}/${DECOR_MODULE_ITEMS.length} · ${animated ? '动态' : '静态'}`

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpenMenu(null)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const toggleMenu = (menu: Exclude<OpenMenu, null>) => {
    setOpenMenu((prev) => (prev === menu ? null : menu))
  }

  return (
    <div ref={containerRef} className='relative flex flex-wrap items-center gap-1.5'>
      {/* 1. 基础排版选择器 */}
      <div className='relative'>
        <button
          type='button'
          onClick={() => toggleMenu('theme')}
          className='inline-flex w-33 items-center justify-between gap-1.5 rounded-md border border-border bg-card px-2.5 py-1 text-xs hover:border-main/45 transition-colors cursor-pointer'>
          <span className='flex min-w-0 items-center gap-1.5'>
            <span className='shrink-0 text-muted-foreground'>排版</span>
            <span className='flex shrink-0 items-center -space-x-1'>
              <span className='inline-block h-2.5 w-2.5 rounded-full border border-border' style={{ backgroundColor: activeTheme.defaultPalette.colors.bg }} />
              <span
                className='inline-block h-2.5 w-2.5 rounded-full border border-border'
                style={{ backgroundColor: activeTheme.defaultPalette.colors.headingDecor }}
              />
            </span>
            <span className='truncate font-medium text-foreground'>{activeTheme.name}</span>
          </span>
          <ChevronDown className='h-3 w-3 shrink-0 text-muted-foreground' />
        </button>

        {openMenu === 'theme' && (
          <div className='absolute left-0 top-full z-50 mt-2 w-96 max-w-[90vw] rounded-lg border border-border bg-popover p-3 shadow-sm animate-in fade-in-0 zoom-in-95 duration-150'>
            <div className='mb-2.5 flex items-center justify-between px-1 font-mono text-[11px] tracking-wider text-muted-foreground'>
              <span>BASIC LAYOUTS · 基础排版</span>
              <span>{WECHAT_THEMES.length} THEMES</span>
            </div>
            <div className='grid max-h-85 grid-cols-2 gap-2 overflow-y-auto pr-1'>
              {WECHAT_THEMES.map((theme) => {
                const isSelected = theme.id === activeTheme.id
                return (
                  <button
                    key={theme.id}
                    type='button'
                    onClick={() => {
                      onThemeChange(theme.id)
                      setOpenMenu(null)
                    }}
                    className={`flex items-center gap-2.5 rounded-lg border p-2.5 text-left transition-colors cursor-pointer ${
                      isSelected ? 'border-main bg-accent/60' : 'border-border hover:border-main/40 hover:bg-secondary/60'
                    }`}>
                    <span className='flex shrink-0 items-center -space-x-1'>
                      <span className='h-3 w-3 rounded-full border border-border' style={{ backgroundColor: theme.defaultPalette.colors.bg }} />
                      <span className='h-3 w-3 rounded-full border border-border' style={{ backgroundColor: theme.defaultPalette.colors.headingDecor }} />
                    </span>
                    <span className='min-w-0 truncate text-xs font-semibold text-foreground'>{theme.name}</span>
                  </button>
                )
              })}
            </div>
          </div>
        )}
      </div>

      {/* 2. 动效选择（与排版解耦） */}
      <div className='relative'>
        <button
          type='button'
          onClick={() => toggleMenu('motion')}
          className='inline-flex w-45 items-center justify-between gap-1.5 rounded-md border border-border bg-card px-2.5 py-1 text-xs hover:border-main/45 transition-colors cursor-pointer'>
          <span className='flex min-w-0 items-center gap-1.5'>
            <span className='shrink-0 text-muted-foreground'>装饰</span>
            <span className='truncate font-medium text-foreground'>{motionSummary}</span>
          </span>
          <ChevronDown className='h-3 w-3 shrink-0 text-muted-foreground' />
        </button>

        {openMenu === 'motion' && (
          <div className='absolute left-0 top-full z-50 mt-2 w-72 rounded-lg border border-border bg-popover p-2.5 shadow-sm animate-in fade-in-0 zoom-in-95 duration-150'>
            <div className='mb-2.5 rounded-md border border-border bg-secondary/40 p-2.5'>
              <div className='mb-2 flex items-center justify-between gap-2 text-[11px]'>
                <span className='font-medium text-muted-foreground'>
                  装饰模块{' '}
                  <span className='font-mono text-foreground'>
                    {enabledCount}/{DECOR_MODULE_ITEMS.length}
                  </span>
                </span>
                <div className='flex items-center gap-1'>
                  <button
                    type='button'
                    onClick={() => onDecorModulesChange({ ...DEFAULT_DECOR_MODULES })}
                    className='rounded px-1.5 py-0.5 text-[10px] text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors cursor-pointer'>
                    全选
                  </button>
                  <button
                    type='button'
                    onClick={() => onDecorModulesChange({ ...EMPTY_DECOR_MODULES })}
                    className='rounded px-1.5 py-0.5 text-[10px] text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors cursor-pointer'>
                    清空
                  </button>
                  <button
                    type='button'
                    onClick={() => onAnimatedChange(!animated)}
                    className={`inline-flex items-center gap-1 rounded border px-1.5 py-0.5 text-[10px] transition-colors cursor-pointer ${
                      animated
                        ? 'border-main/40 bg-main/10 font-semibold text-main'
                        : 'border-border bg-background/70 text-muted-foreground hover:text-foreground'
                    }`}>
                    <span className={`h-1.5 w-1.5 rounded-full ${animated ? 'bg-main' : 'bg-muted-foreground/50'}`} />
                    动态
                  </button>
                </div>
              </div>
              <div className='grid grid-cols-2 gap-1.5'>
                {DECOR_MODULE_ITEMS.map((item) => {
                  const active = decorModules[item.key]
                  return (
                    <button
                      key={item.key}
                      type='button'
                      onClick={() =>
                        onDecorModulesChange({
                          ...decorModules,
                          [item.key]: !active
                        })
                      }
                      className={`flex items-center justify-between gap-1.5 rounded-md border px-2 py-1 text-left text-[11px] transition-colors cursor-pointer ${
                        active
                          ? 'border-main/40 bg-main/10 font-medium text-main'
                          : 'border-border bg-background/60 text-muted-foreground hover:text-foreground'
                      }`}>
                      <span className='truncate'>{item.label}</span>
                      {active && <Check className='h-3 w-3 shrink-0' />}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className='mb-2 flex items-center justify-between px-1 font-mono text-[11px] tracking-wider text-muted-foreground'>
              <span>DECOR PRESETS · 装饰</span>
              <span>{MOTION_PRESETS.length} PRESETS</span>
            </div>
            <div className='max-h-64 space-y-1.5 overflow-y-auto pr-0.5'>
              {MOTION_PRESETS.map((preset) => {
                const isSelected = preset.id === activeMotion.id
                return (
                  <button
                    key={preset.id}
                    type='button'
                    onClick={() => {
                      onMotionChange(preset.id)
                      setOpenMenu(null)
                    }}
                    className={`flex w-full items-center justify-between gap-2 rounded-lg border px-2.5 py-2 text-left transition-colors cursor-pointer ${
                      isSelected ? 'border-main bg-accent/60 font-semibold' : 'border-border hover:border-main/40 hover:bg-secondary/60'
                    }`}>
                    <span className='text-xs text-foreground'>{preset.name}</span>
                    <span className='font-mono text-[10px] text-muted-foreground'>{preset.id}</span>
                  </button>
                )
              })}
            </div>
          </div>
        )}
      </div>

      {/* 3. 主题配色 */}
      <PaletteMenu
        activeTheme={activeTheme}
        paletteId={paletteId}
        customColors={customColors}
        isOpen={openMenu === 'palette'}
        onToggle={() => toggleMenu('palette')}
        onClose={() => setOpenMenu(null)}
        onPaletteChange={onPaletteChange}
        onCustomColorsChange={onCustomColorsChange}
      />

      {/* 4. 字号选择 */}
      <div className='relative'>
        <button
          type='button'
          onClick={() => toggleMenu('fontSize')}
          className='inline-flex w-23 items-center justify-between gap-1.5 rounded-md border border-border bg-card px-2.5 py-1 text-xs hover:border-main/45 transition-colors cursor-pointer'>
          <span className='flex items-center gap-1.5'>
            <span className='shrink-0 text-muted-foreground'>字号</span>
            <span className='font-mono font-medium tabular-nums text-foreground'>{fontSize}px</span>
          </span>
          <ChevronDown className='h-3 w-3 shrink-0 text-muted-foreground' />
        </button>

        {openMenu === 'fontSize' && (
          <div className='absolute right-0 top-full z-50 mt-2 w-28 rounded-lg border border-border bg-popover p-1.5 shadow-sm animate-in fade-in-0 zoom-in-95 duration-150'>
            <div className='space-y-1'>
              {FONT_SIZES.map((size) => {
                const isSelected = size === fontSize
                return (
                  <button
                    key={size}
                    type='button'
                    onClick={() => {
                      onFontSizeChange(size)
                      setOpenMenu(null)
                    }}
                    className={`flex w-full items-center justify-between rounded-md px-2.5 py-1.5 font-mono text-xs tabular-nums transition-colors cursor-pointer ${
                      isSelected ? 'bg-accent font-semibold text-main' : 'text-muted-foreground hover:bg-secondary/60 hover:text-foreground'
                    }`}>
                    <span>{size}px</span>
                    {isSelected && <Check className='h-3.5 w-3.5 text-main' />}
                  </button>
                )
              })}
            </div>
          </div>
        )}
      </div>

      {/* 5. 章节编号开关 */}
      <label
        className='inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-2.5 py-1 text-xs hover:border-main/45 transition-colors cursor-pointer select-none'
        title='切换二级/三级标题自动数字编号或无编号指示符'>
        <input
          type='checkbox'
          checked={headingNumbering === 'numeric'}
          onChange={(e) => onHeadingNumberingChange(e.target.checked ? 'numeric' : 'none')}
          className='h-3.5 w-3.5 accent-main cursor-pointer'
        />
        <span className='font-medium text-foreground'>编号</span>
      </label>
    </div>
  )
}
