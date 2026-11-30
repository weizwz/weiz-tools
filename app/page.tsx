/* eslint-disable @next/next/no-img-element */
'use client'

import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import Link from 'next/link'
import { Search, Pin, X, ArrowUpRight, RotateCcw } from 'lucide-react'
import { tools, categories } from '@/data/tools'
import { useI18n } from '@/lib/i18n'
import { useState, useEffect, useRef } from 'react'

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

  const popularTools = tools.slice(0, 4)

  return (
    <div className='min-h-screen flex flex-col bg-background'>
      <Navbar />

      <main className='flex-1 pt-14'>
        <div className='max-w-7xl mx-auto border-x border-border min-h-[calc(100vh-3.5rem)] flex flex-col'>
          {/* 顶部紧凑检索区：用线条与留白构建清晰排版层级，首屏直达工具 */}
          <section className='px-5 sm:px-8 pt-8 pb-7 border-b border-border animate-in fade-in-0 slide-in-from-bottom-1 duration-300'>
            <div className='flex flex-col lg:flex-row lg:items-end justify-between gap-6'>
              <div className='space-y-2 max-w-xl'>
                <p className='text-[11px] font-mono uppercase tracking-[0.16em] text-main font-medium'>{t.home.heroTag}</p>
                <h1 className='text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-foreground leading-tight'>{t.home.heroTitle}</h1>
                <p className='text-sm text-muted-foreground leading-relaxed'>{t.home.heroDescription}</p>
              </div>

              <div className='w-full lg:w-100 shrink-0 space-y-2.5'>
                <div className='relative group'>
                  <Search className='absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-main transition-colors duration-150' />
                  <input
                    ref={searchInputRef}
                    type='text'
                    placeholder={t.home.searchPlaceholder}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className='w-full pl-10 pr-10 py-2 rounded-lg border border-border bg-background text-sm text-foreground placeholder:text-muted-foreground/75 focus:outline-none focus:border-main focus:ring-2 focus:ring-main/15 transition-[border-color,box-shadow] duration-150'
                  />
                  {searchQuery ? (
                    <button
                      type='button'
                      onClick={() => setSearchQuery('')}
                      aria-label='Clear search'
                      className='absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-muted-foreground hover:text-main transition-colors cursor-pointer'>
                      <X className='w-3.5 h-3.5' />
                    </button>
                  ) : (
                    <kbd className='hidden sm:inline-flex absolute right-2.5 top-1/2 -translate-y-1/2 items-center justify-center min-w-5 h-5 px-1.5 text-[11px] font-mono text-muted-foreground border border-border rounded-sm'>
                      /
                    </kbd>
                  )}
                </div>

                <div className='flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground'>
                  <span className='font-mono text-[11px] uppercase tracking-wider text-muted-foreground/75'>{t.home.popularTools}</span>
                  {popularTools.map((tool) => {
                    const toolName = t.tools[tool.id]?.name || tool.name
                    return (
                      <Link key={tool.id} href={tool.href} className='hover:text-main transition-colors duration-150 underline-offset-4 hover:underline'>
                        {toolName}
                      </Link>
                    )
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* 分类筛选线框条 */}
          <section id='all-tools' className='flex-1 flex flex-col'>
            <div className='px-5 sm:px-8 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-2'>
              <div className='flex items-center gap-2.5 py-3'>
                <h2 className='text-sm font-semibold tracking-tight text-foreground'>{t.home.allTools}</h2>
                <span className='text-xs font-mono text-main tabular-nums'>{String(filteredTools.length).padStart(2, '0')}</span>
              </div>

              <div className='flex items-center gap-5 overflow-x-auto no-scrollbar -mb-px'>
                {categories.map((category) => {
                  const isActive = selectedCategory === category
                  return (
                    <button
                      key={category}
                      type='button'
                      onClick={() => setSelectedCategory(category)}
                      className={`relative py-3 text-xs whitespace-nowrap transition-colors duration-150 cursor-pointer border-b-2 ${
                        isActive ? 'border-main text-main font-medium' : 'border-transparent text-muted-foreground hover:text-foreground'
                      }`}>
                      {category === '首页' ? '全部' : category}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* 线条化工具网格 */}
            <div className='p-5 sm:p-8 flex-1 animate-in fade-in-0 duration-300'>
              {filteredTools.length > 0 ? (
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
                          className={`absolute top-4 right-4 z-10 p-1.5 rounded-md transition-all duration-150 cursor-pointer ${
                            isPinned ? 'text-main opacity-100' : 'text-muted-foreground/60 hover:text-main opacity-0 group-hover:opacity-100'
                          }`}
                          title={t.home.pinTool}
                          aria-label={t.home.pinTool}>
                          <Pin className={`w-3.5 h-3.5 ${isPinned ? 'fill-current' : ''}`} />
                        </button>

                        <Link href={tool.href} className='block h-full'>
                          <article className='h-full rounded-lg border border-border bg-background p-5 flex flex-col justify-between gap-6 transition-[border-color,transform] duration-200 ease-out hover:-translate-y-0.5 hover:border-main/60'>
                            <div className='space-y-3.5'>
                              <div className='w-9 h-9 rounded-md border border-border flex items-center justify-center overflow-hidden p-1.5 group-hover:border-main/40 transition-colors duration-150'>
                                <img src={tool.previewImage} alt={toolName} className='w-full h-full object-contain' />
                              </div>

                              <div className='pr-4'>
                                <h3 className='text-[15px] font-semibold tracking-[-0.01em] text-foreground group-hover:text-main transition-colors duration-150 truncate'>
                                  {toolName}
                                </h3>
                                <p className='text-[13px] text-muted-foreground line-clamp-2 mt-1.5 leading-relaxed'>{toolDesc}</p>
                              </div>
                            </div>

                            <div className='flex items-center justify-between pt-3 border-t border-border/80'>
                              <span className='text-[11px] font-mono text-muted-foreground'>{tool.category}</span>
                              <ArrowUpRight className='w-3.5 h-3.5 text-muted-foreground/50 group-hover:text-main group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-150' />
                            </div>
                          </article>
                        </Link>
                      </div>
                    )
                  })}
                </div>
              ) : (
                <div className='text-center py-20 px-4 border border-dashed border-border rounded-lg'>
                  <p className='text-sm text-muted-foreground mb-4'>{t.home.noMatchTools}</p>
                  <button
                    type='button'
                    onClick={() => {
                      setSearchQuery('')
                      setSelectedCategory('首页')
                    }}
                    className='inline-flex items-center gap-1.5 px-4 py-1.5 rounded-md text-xs font-medium border border-border text-foreground hover:border-main hover:text-main transition-colors duration-150 cursor-pointer'>
                    <RotateCcw className='w-3.5 h-3.5' />
                    <span>重置筛选</span>
                  </button>
                </div>
              )}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  )
}
