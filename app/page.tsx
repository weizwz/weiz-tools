/* eslint-disable @next/next/no-img-element */
'use client'

import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import Link from 'next/link'
import { Search, Pin, X, ArrowUpRight, RotateCcw } from 'lucide-react'
import { tools, categories } from '@/data/tools'
import { useI18n } from '@/lib/i18n'
import { useState, useEffect, useRef } from 'react'

const recommendedProjectIds = ['oppo-widget-cover', 'markdown-to-wechat', 'json-formatter']

export default function Home() {
  const { t } = useI18n()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('首页')
  const [pinnedTools, setPinnedTools] = useState<string[]>([])
  const searchInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const handleFilterCategory = (e: Event) => {
      const customEvent = e as CustomEvent
      setSelectedCategory(customEvent.detail)
    }
    window.addEventListener('filterCategory', handleFilterCategory)
    return () => window.removeEventListener('filterCategory', handleFilterCategory)
  }, [])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === '/' && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
        e.preventDefault()
        searchInputRef.current?.focus()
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

  const filteredTools = tools
    .filter((tool) => {
      const toolLocale = t.tools[tool.id]
      const name = (toolLocale?.name || tool.name).toLowerCase()
      const desc = (toolLocale?.description || tool.description).toLowerCase()
      const q = searchQuery.trim().toLowerCase()
      const matchesSearch = q === '' || name.includes(q) || desc.includes(q)
      const matchesCategory = selectedCategory === '首页' || selectedCategory === '全部' || tool.category === selectedCategory
      return matchesSearch && matchesCategory
    })
    .sort((a, b) => {
      const aPin = pinnedTools.includes(a.id) ? 1 : 0
      const bPin = pinnedTools.includes(b.id) ? 1 : 0
      return bPin - aPin
    })

  const popularTools = tools.slice(0, 5)
  const recommendedProjects = recommendedProjectIds.map((id) => tools.find((item) => item.id === id)).filter(Boolean) as typeof tools

  return (
    <div className='min-h-screen flex flex-col bg-background'>
      <Navbar />

      <section className='relative pt-24 pb-12 border-b border-border overflow-hidden bg-background'>
        <div
          aria-hidden='true'
          className='pointer-events-none absolute inset-0 geist-grid-bg opacity-50 mask-[radial-gradient(ellipse_80%_75%_at_50%_20%,#000_30%,transparent_100%)]'
        />
        <div aria-hidden='true' className='pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-160 h-65 rounded-full bg-main/8 blur-3xl' />

        <div className='relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='relative border border-border bg-card/95 backdrop-blur-xs rounded-xl p-6 sm:p-8 lg:p-10'>
            <span aria-hidden='true' className='absolute -top-2.5 -left-1.5 font-mono text-sm text-main/45 select-none'>
              +
            </span>
            <span aria-hidden='true' className='absolute -top-2.5 -right-1.5 font-mono text-sm text-main/45 select-none'>
              +
            </span>
            <span aria-hidden='true' className='absolute -bottom-2.5 -left-1.5 font-mono text-sm text-main/45 select-none'>
              +
            </span>
            <span aria-hidden='true' className='absolute -bottom-2.5 -right-1.5 font-mono text-sm text-main/45 select-none'>
              +
            </span>

            <div className='flex flex-col lg:flex-row gap-10 lg:gap-12 items-start lg:items-center'>
              <div className='w-full lg:w-7/12'>
                <div className='mb-6'>
                  <div className='inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-accent border border-main/20 text-[11px] font-mono uppercase tracking-wider text-main mb-4'>
                    <span className='w-1.5 h-1.5 rounded-full bg-main' />
                    <span>{t.home.heroTag}</span>
                  </div>
                  <h1 className='text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.03em] text-foreground mb-3 leading-[1.12]'>{t.home.heroTitle}</h1>
                  <p className='text-muted-foreground text-sm sm:text-base leading-relaxed max-w-xl'>{t.home.heroDescription}</p>
                </div>

                <div className='relative mb-5 max-w-xl group'>
                  <Search className='absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-main transition-colors' />
                  <input
                    ref={searchInputRef}
                    type='text'
                    placeholder={t.home.searchPlaceholder}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className='w-full pl-10 pr-12 py-2.5 rounded-lg border border-border bg-muted/50 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:bg-card focus:border-main focus:ring-2 focus:ring-main/20 transition-all'
                  />
                  {searchQuery ? (
                    <button
                      type='button'
                      onClick={() => setSearchQuery('')}
                      aria-label='Clear search'
                      className='absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-muted-foreground hover:text-main hover:bg-accent cursor-pointer transition-colors'>
                      <X className='w-3.5 h-3.5' />
                    </button>
                  ) : (
                    <kbd className='hidden sm:inline-flex absolute right-2.5 top-1/2 -translate-y-1/2 items-center justify-center min-w-5 h-5 px-1.5 text-[11px] font-mono text-muted-foreground bg-card border border-border rounded-md'>
                      /
                    </kbd>
                  )}
                </div>

                <div className='flex flex-wrap items-center gap-1.5'>
                  <span className='text-[11px] font-mono uppercase tracking-wider text-muted-foreground mr-1'>{t.home.popularTools}</span>
                  {popularTools.map((tool) => {
                    const toolName = t.tools[tool.id]?.name || tool.name
                    return (
                      <Link
                        key={tool.id}
                        href={tool.href}
                        className='inline-flex items-center px-2.5 py-1 rounded-md bg-secondary hover:bg-accent text-xs font-medium text-muted-foreground hover:text-main border border-border hover:border-main/35 transition-colors'>
                        {toolName}
                      </Link>
                    )
                  })}
                </div>
              </div>

              <div className='w-full lg:w-5/12'>
                <div className='rounded-xl border border-border bg-card overflow-hidden'>
                  <div className='flex items-center justify-between px-4 py-2.5 border-b border-border bg-secondary/80'>
                    <span className='text-[11px] font-mono uppercase tracking-wider text-muted-foreground'>{t.home.recommendedProjects}</span>
                    <span className='text-[11px] font-mono text-main bg-main-soft border border-main/20 px-1.5 py-0.5 rounded-md tabular-nums'>
                      0{recommendedProjects.length}
                    </span>
                  </div>
                  <div className='divide-y divide-border'>
                    {recommendedProjects.map((project, idx) => {
                      const toolLocale = t.tools[project.id]
                      const projectName = toolLocale?.name || project.name
                      const projectDesc = toolLocale?.description || project.description

                      return (
                        <Link key={project.id} href={project.href} className='block group'>
                          <div className='flex items-center gap-3 px-4 py-3 bg-card hover:bg-accent/40 transition-colors'>
                            <span className='text-[11px] font-mono text-muted-foreground/70 group-hover:text-main tabular-nums w-4 shrink-0 transition-colors'>
                              0{idx + 1}
                            </span>
                            <div className='w-10 h-10 shrink-0 rounded-lg bg-muted/60 border border-border group-hover:border-main/30 group-hover:bg-accent/50 overflow-hidden flex items-center justify-center p-1.5 transition-colors'>
                              <img src={project.previewImage} alt={projectName} className='w-full h-full object-contain' />
                            </div>
                            <div className='flex-1 min-w-0'>
                              <h3 className='font-medium text-sm text-foreground group-hover:text-main transition-colors truncate'>{projectName}</h3>
                              <p className='text-xs text-muted-foreground line-clamp-1 mt-0.5'>{projectDesc}</p>
                            </div>
                            <ArrowUpRight className='w-4 h-4 text-muted-foreground/60 group-hover:text-main group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0' />
                          </div>
                        </Link>
                      )
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id='all-tools' className='flex-1 py-10 sm:py-12'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-border'>
            <div className='flex items-center gap-2.5'>
              <h2 className='text-lg sm:text-xl font-semibold tracking-[-0.02em] text-foreground'>{t.home.allTools}</h2>
              <span className='text-xs font-mono text-main bg-main-soft border border-main/20 px-2.5 py-0.5 rounded-full tabular-nums'>
                {filteredTools.length}
              </span>
            </div>

            <div className='flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar'>
              {categories.map((category) => {
                const isActive = selectedCategory === category
                return (
                  <button
                    key={category}
                    type='button'
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                      isActive ? 'bg-main text-white' : 'bg-transparent text-muted-foreground hover:text-foreground hover:bg-muted'
                    }`}>
                    {category === '首页' ? '全部' : category}
                  </button>
                )
              })}
            </div>
          </div>

          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4'>
            {filteredTools.map((tool) => {
              const toolLocale = t.tools[tool.id]
              const toolName = toolLocale?.name || tool.name
              const toolDesc = toolLocale?.description || tool.description
              const isPinned = pinnedTools.includes(tool.id)

              return (
                <div key={tool.id} className='relative group'>
                  <button
                    type='button'
                    onClick={(e) => {
                      e.preventDefault()
                      togglePin(tool.id)
                    }}
                    className={`absolute top-3.5 right-3.5 z-10 p-1.5 rounded-md border transition-all cursor-pointer ${
                      isPinned
                        ? 'bg-main text-white border-main'
                        : 'bg-card text-muted-foreground border-border hover:text-main hover:border-main/40 opacity-0 group-hover:opacity-100'
                    }`}
                    title={t.home.pinTool}
                    aria-label={t.home.pinTool}>
                    <Pin className={`w-3 h-3 ${isPinned ? 'fill-current' : ''}`} />
                  </button>

                  <Link href={tool.href} className='block h-full'>
                    <div className='card-style rounded-xl p-5 h-full flex flex-col justify-between gap-5 hover:-translate-y-0.5'>
                      <div className='flex items-start gap-3 pr-7'>
                        <div className='w-10 h-10 shrink-0 rounded-lg bg-muted/60 border border-border group-hover:border-main/30 group-hover:bg-accent/50 flex items-center justify-center overflow-hidden p-1.5 transition-colors'>
                          <img src={tool.previewImage} alt={toolName} className='w-full h-full object-contain' />
                        </div>
                        <div className='min-w-0'>
                          <h3 className='text-[15px] font-semibold tracking-[-0.01em] text-foreground group-hover:text-main transition-colors truncate'>
                            {toolName}
                          </h3>
                          <p className='text-xs text-muted-foreground line-clamp-2 mt-1 leading-relaxed'>{toolDesc}</p>
                        </div>
                      </div>

                      <div className='flex items-center justify-between pt-3 border-t border-border'>
                        <span className='text-[11px] font-mono text-muted-foreground'>{tool.category}</span>
                        <ArrowUpRight className='w-3.5 h-3.5 text-muted-foreground/50 group-hover:text-main group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all' />
                      </div>
                    </div>
                  </Link>
                </div>
              )
            })}
          </div>

          {filteredTools.length === 0 && (
            <div className='text-center py-16 px-4 bg-secondary/40 rounded-xl border border-border'>
              <p className='text-sm text-muted-foreground mb-4'>{t.home.noMatchTools}</p>
              <button
                type='button'
                onClick={() => {
                  setSearchQuery('')
                  setSelectedCategory('首页')
                }}
                className='inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-medium bg-main text-white hover:bg-hover transition-colors cursor-pointer'>
                <RotateCcw className='w-3.5 h-3.5' />
                <span>重置筛选</span>
              </button>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  )
}
