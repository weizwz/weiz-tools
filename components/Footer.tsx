'use client'

import Link from 'next/link'
import { useI18n } from '@/lib/i18n'

export function Footer() {
  const { t } = useI18n()

  return (
    <footer className='w-full h-12 bg-background border-t border-border'>
      <div className='max-w-7xl mx-auto h-full px-4 lg:px-8 border-x border-border flex items-center justify-between text-muted-foreground font-mono text-[11px]'>
        <div className='flex items-center gap-3'>
          <span className='inline-flex items-center gap-2'>
            <span className='w-1.5 h-1.5 rounded-full bg-main' />
            <span className='font-medium text-foreground'>{t.common.siteName}</span>
          </span>
          <span className='text-border'>·</span>
          <span>© {new Date().getFullYear()}</span>
          <span className='text-border'>·</span>
          <Link href='/about' className='hover:text-main transition-colors'>
            {t.nav.about}
          </Link>
        </div>
        <div className='hidden md:flex items-center gap-2'>
          <span>Built with</span>
          <span className='text-main font-semibold'>Next.js</span>
          <span>·</span>
          <span className='text-main font-semibold'>Tailwind CSS</span>
          <span>·</span>
          <span className='text-main font-semibold'>Radix UI</span>
          <span>·</span>
          <span className='text-main font-semibold'>Cloudflare</span>
        </div>
      </div>
    </footer>
  )
}
