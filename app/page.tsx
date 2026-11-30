'use client'

import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import Link from 'next/link'
import {
  Search,
  Star,
  X,
  ArrowUpRight,
  RotateCcw,
  SearchX,
  Smartphone,
  Braces,
  Binary,
  Palette,
  Clock,
  FileText,
  CodeXml,
  AlignLeft,
  FileOutput,
  Newspaper,
  Link2,
  Fingerprint,
  ShieldCheck,
  Ruler,
  Wrench,
  type LucideIcon
} from 'lucide-react'
import { tools, categories } from '@/data/tools'
import { useI18n } from '@/lib/i18n'
import { useState, useEffect, useRef, useMemo } from 'react'

const TOOL_ICONS: Record<string, LucideIcon> = {
  'oppo-widget-cover': Smartphone,
  'json-formatter': Braces,
  base64: Binary,
  'color-picker': Palette,
  timestamp: Clock,
  'markdown-editor': FileText,
  'html-to-markdown': CodeXml,
  'markdown-formatting': AlignLeft,
  'markdown-export': FileOutput,
  'markdown-to-wechat': Newspaper,
  'url-encoder': Link2,
  'uuid-generator': Fingerprint,
  'hash-generator': ShieldCheck,
  'unit-converter': Ruler
}

const QUICK_KEYWORDS = ['MD 转公众号', 'JSON', 'Base64', '时间戳']

export default function Home() {
  const { t } = useI18n()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('首页')
  const [pinnedTools, setPinnedTools] = useState<string[]>([])
  const searchInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const handleFilterCategory = (e: Event) => {
      const customEvent = e as CustomEvent<string>
      setSelectedCategory(customEvent.detail)
    }
    window.addEventListener('filterCategory', handleFilterCategory)
    return () => window.removeEventListener('filterCategory', handleFilterCategory)
  }, [])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      const isTyping = target?.tagName === 'INPUT' || target?.tagName === 'TEXTAREA'
      if ((e.key === '/' && !isTyping) || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) {
        e.preventDefault()
        searchInputRef.current?.focus()
        searchInputRef.current?.select()
      } else if (e.key === 'Escape' && document.activeElement === searchInputRef.current) {
        searchInputRef.current?.blur()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  useEffect(() => {
    const saved = localStorage.getItem('pinnedTools')
    if (!saved) return
    Promise.resolve().then(() => {
      try {
        setPinnedTools(JSON.parse(saved))
      } catch {
        // ignore storage errors
      }
    })
  }, [])

  const togglePin = (toolId: string) => {
    const newPinned = pinnedTools.includes(toolId) ? pinnedTools.filter((id) => id !== toolId) : [...pinnedTools, toolId]
    setPinnedTools(newPinned)
    localStorage.setItem('pinnedTools', JSON.stringify(newPinned))
  }

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { 首页: tools.length }
    for (const cat of categories) {
      if (cat !== '首页') {
        counts[cat] = tools.filter((tool) => tool.category === cat).length
      }
    }
    return counts
  }, [])

  const filteredTools = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return tools
      .filter((tool) => {
        const toolLocale = t.tools[tool.id]
        const name = (toolLocale?.name || tool.name).toLowerCase()
        const desc = (toolLocale?.description || tool.description).toLowerCase()
        const tags = (tool.tags || []).join(' ').toLowerCase()
        const matchesSearch = q === '' || name.includes(q) || desc.includes(q) || tags.includes(q) || tool.category.toLowerCase().includes(q)
        const matchesCategory = selectedCategory === '首页' || selectedCategory === '全部' || tool.category === selectedCategory
        return matchesSearch && matchesCategory
      })
      .sort((a, b) => {
        const aPin = pinnedTools.includes(a.id) ? 1 : 0
        const bPin = pinnedTools.includes(b.id) ? 1 : 0
        return bPin - aPin
      })
  }, [searchQuery, selectedCategory, pinnedTools, t])

  return (
    <div className='min-h-screen flex flex-col bg-background text-foreground'>
      <Navbar />

      <main className='w-full pt-14 flex-1'>
        <div className='max-w-7xl mx-auto px-4 lg:px-8 border-x border-border min-h-[calc(100vh-3.5rem-3rem)] flex flex-col'>
          {/* Top Command & Architecture Wireframe Header */}
          <section className='w-full pt-8 pb-7 border-b border-border animate-in fade-in-0 slide-in-from-bottom-1 duration-300'>
            <div className='flex flex-col lg:flex-row lg:items-end justify-between gap-6'>
              {/* Left: Compact Brand Lineage */}
              <div className='space-y-2'>
                <div className='inline-flex items-center gap-2 px-2 py-0.5 rounded bg-accent text-main'>
                  <span className='w-1.5 h-1.5 rounded-full bg-main animate-pulse' />
                  <span className='font-mono text-[11px] font-semibold tracking-[0.14em] uppercase'>{t.home.heroTag}</span>
                </div>
                <h1 className='text-2xl sm:text-[30px] font-semibold tracking-[-0.03em] text-foreground leading-tight'>{t.home.heroTitle}</h1>
                <p className='text-sm text-muted-foreground max-w-xl leading-relaxed'>{t.home.heroDescription}</p>
              </div>

              {/* Right: Search Command Bar & Quick Filter Chips */}
              <div className='w-full lg:w-115 flex flex-col gap-2.5 shrink-0'>
                <div className='relative group'>
                  <Search className='absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-main transition-colors' />
                  <input
                    ref={searchInputRef}
                    type='text'
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t.home.searchPlaceholder}
                    className='w-full h-11 pl-10 pr-20 bg-card border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-main focus:ring-2 focus:ring-main/15 transition-all'
                  />
                  {searchQuery ? (
                    <button
                      type='button'
                      onClick={() => setSearchQuery('')}
                      aria-label='Clear search'
                      className='absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-md text-muted-foreground hover:text-main hover:bg-accent transition-colors cursor-pointer'>
                      <X className='w-3.5 h-3.5' />
                    </button>
                  ) : (
                    <div className='hidden sm:flex absolute inset-y-0 right-0 pr-2.5 items-center gap-1.5 pointer-events-none'>
                      <kbd className='px-1.5 py-0.5 rounded bg-secondary border border-border text-[11px] font-mono font-semibold text-muted-foreground'>
                        ⌘K
                      </kbd>
                      <kbd className='px-1.5 py-0.5 rounded bg-secondary border border-border text-[11px] font-mono font-semibold text-muted-foreground'>/</kbd>
                    </div>
                  )}
                </div>

                {/* Preset Fast Filter Pills */}
                <div className='flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5 text-muted-foreground'>
                  <span className='font-mono text-[10px] uppercase tracking-wider shrink-0 font-medium mr-1'>{t.home.popularTools}</span>
                  {QUICK_KEYWORDS.map((kw) => (
                    <button
                      key={kw}
                      type='button'
                      onClick={() => {
                        setSearchQuery(kw)
                        searchInputRef.current?.focus()
                      }}
                      className='font-mono text-[11px] px-2 py-0.5 rounded bg-secondary hover:bg-accent hover:text-main border border-border hover:border-main/30 transition-colors whitespace-nowrap cursor-pointer'>
                      {kw}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Sticky Filter & Status Ribbon Rail */}
          <section id='all-tools' className='w-full border-b border-border sticky top-14 z-20 bg-background/95 backdrop-blur-sm'>
            <div className='flex items-center justify-between gap-4 py-2.5'>
              <div className='flex items-center gap-1 overflow-x-auto no-scrollbar'>
                {categories.map((category) => {
                  const isActive = selectedCategory === category
                  const count = categoryCounts[category] ?? 0
                  return (
                    <button
                      key={category}
                      type='button'
                      onClick={() => setSelectedCategory(category)}
                      className={`px-3 py-1.5 rounded-md text-[13px] font-medium transition-colors flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                        isActive ? 'bg-main text-white' : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
                      }`}>
                      <span>{category === '首页' ? '全部工具' : category}</span>
                      <span
                        className={`font-mono text-[10px] px-1.5 py-0.2 rounded-full tabular-nums ${
                          isActive ? 'bg-white/20 text-white' : 'bg-muted text-muted-foreground'
                        }`}>
                        {count}
                      </span>
                    </button>
                  )
                })}
              </div>

              <div className='hidden sm:flex items-center gap-2 shrink-0 font-mono text-[11px] text-muted-foreground'>
                <span className='inline-block w-2 h-2 rounded-full bg-emerald-500' />
                <span>100% 浏览器客户端直算</span>
              </div>
            </div>
          </section>

          {/* Interactive Tool Matrix Grid */}
          <section className='py-8 flex-1 animate-in fade-in-0 duration-300'>
            {filteredTools.length > 0 ? (
              <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4'>
                {filteredTools.map((tool) => {
                  const toolLocale = t.tools[tool.id]
                  const toolName = toolLocale?.name || tool.name
                  const toolDesc = toolLocale?.description || tool.description
                  const isPinned = pinnedTools.includes(tool.id)
                  const Icon = TOOL_ICONS[tool.id] || Wrench
                  const cardTags = Array.from(new Set([tool.category, ...(tool.tags || [])])).slice(0, 3)

                  return (
                    <div key={tool.id} className='relative group'>
                      {/* Star / Pin Button */}
                      <button
                        type='button'
                        onClick={(e) => {
                          e.preventDefault()
                          e.stopPropagation()
                          togglePin(tool.id)
                        }}
                        aria-label={t.home.pinTool}
                        title={t.home.pinTool}
                        className={`absolute top-3.5 right-3.5 z-10 w-7 h-7 rounded-md border flex items-center justify-center transition-colors cursor-pointer ${
                          isPinned ? 'bg-main border-main text-white' : 'bg-secondary border-border text-muted-foreground hover:text-main hover:border-main/40'
                        }`}>
                        <Star className={`w-3.5 h-3.5 ${isPinned ? 'fill-current' : ''}`} />
                      </button>

                      <Link href={tool.href} className='block h-full'>
                        <article
                          className={`h-full flex flex-col justify-between p-3.5 rounded-xl border transition-all duration-200 hover:-translate-y-0.5 ${
                            isPinned
                              ? 'bg-linear-to-b from-accent/70 to-card border-main shadow-[0_4px_20px_rgba(37,99,235,0.12)] hover:shadow-[0_8px_24px_rgba(37,99,235,0.18)]'
                              : 'bg-card border-border hover:border-main/60 hover:shadow-[0_8px_20px_-6px_rgba(37,99,235,0.12)]'
                          }`}>
                          {/* Row 1: Header (Icon + Title) */}
                          <div className='flex items-center gap-2.5 pr-9 mb-3 min-w-0'>
                            <div
                              className={`w-7 h-7 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                                isPinned ? 'bg-card border-main/30 text-main' : 'bg-accent border-main/20 text-main'
                              }`}>
                              <Icon className='w-4 h-4' />
                            </div>
                            <h3
                              className={`text-[15px] font-semibold tracking-tight truncate transition-colors ${
                                isPinned ? 'text-main' : 'text-foreground group-hover:text-main'
                              }`}>
                              {toolName}
                            </h3>
                          </div>

                          {/* Row 2: Middle Preview / Description Box */}
                          <div
                            className={`relative h-28 w-full rounded-lg border overflow-hidden flex flex-col items-center justify-center text-center p-3.5 select-none transition-colors ${
                              isPinned ? 'bg-accent/60 border-main/25' : 'bg-secondary/70 border-border group-hover:bg-accent/35'
                            }`}>
                            <div
                              className={`w-8 h-8 rounded-full bg-card border flex items-center justify-center text-main mb-2 group-hover:scale-105 transition-transform ${
                                isPinned ? 'border-main/30' : 'border-border'
                              }`}>
                              <Icon className='w-4 h-4' />
                            </div>
                            <p className='text-xs text-muted-foreground line-clamp-2 leading-relaxed max-w-55'>{toolDesc}</p>
                          </div>

                          {/* Row 3: Footer (Tags + Arrow Link) */}
                          <div className={`border-t pt-3 mt-3 flex items-center justify-between gap-2 ${isPinned ? 'border-main/25' : 'border-border/80'}`}>
                            <div className='flex items-center gap-1.5 flex-wrap'>
                              {cardTags.map((tag) => (
                                <span
                                  key={tag}
                                  className={`font-mono text-[10px] px-1.5 py-0.5 rounded border ${
                                    isPinned ? 'bg-card border-main/25 text-main' : 'bg-secondary border-border text-muted-foreground'
                                  }`}>
                                  {tag}
                                </span>
                              ))}
                            </div>
                            <ArrowUpRight
                              className={`w-4 h-4 shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all ${
                                isPinned ? 'text-main' : 'text-muted-foreground group-hover:text-main'
                              }`}
                            />
                          </div>
                        </article>
                      </Link>
                    </div>
                  )
                })}
              </div>
            ) : (
              <div className='flex flex-col items-center justify-center py-20 text-center border border-dashed border-border rounded-xl my-4 bg-card'>
                <div className='w-12 h-12 rounded-full bg-accent text-main flex items-center justify-center mb-3'>
                  <SearchX className='w-6 h-6' />
                </div>
                <h4 className='text-base font-semibold text-foreground'>未找到匹配的工具</h4>
                <p className='text-[13px] text-muted-foreground mt-1 max-w-sm'>{t.home.noMatchTools}</p>
                <button
                  type='button'
                  onClick={() => {
                    setSearchQuery('')
                    setSelectedCategory('首页')
                  }}
                  className='mt-4 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-main text-white text-[13px] font-medium hover:bg-hover transition-colors cursor-pointer'>
                  <RotateCcw className='w-3.5 h-3.5' />
                  <span>重置搜索与筛选</span>
                </button>
              </div>
            )}
          </section>
        </div>
      </main>

      <Footer />
    </div>
  )
}
