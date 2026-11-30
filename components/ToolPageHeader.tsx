'use client'

import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Tool } from '@/data/tools'
import { useToolI18n } from '@/lib/i18n'

interface ToolPageHeaderProps {
  tool: Tool
}

export function ToolPageHeader({ tool }: ToolPageHeaderProps) {
  const { name, description } = useToolI18n(tool.id)

  return (
    <section className='w-full pt-8 pb-6 border-b border-border'>
      <div className='flex flex-col sm:flex-row sm:items-end justify-between gap-4'>
        <div className='space-y-2'>
          <Link
            href='/'
            className='inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-secondary hover:bg-accent text-[11px] font-mono text-muted-foreground hover:text-main border border-border hover:border-main/30 transition-colors'>
            <ArrowLeft className='w-3 h-3' />
            <span>{tool.category}</span>
          </Link>
          <h1 className='text-xl sm:text-2xl font-semibold tracking-tight text-foreground'>{name}</h1>
          <p className='text-xs sm:text-sm text-muted-foreground max-w-2xl leading-relaxed'>{description}</p>
        </div>

        {tool.tags && tool.tags.length > 0 && (
          <div className='flex flex-wrap gap-1.5 shrink-0'>
            {tool.tags.map((tag) => (
              <Badge
                key={tag}
                variant='secondary'
                className='px-2 py-0.5 text-[11px] font-mono bg-secondary border border-border text-muted-foreground rounded-md'>
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
