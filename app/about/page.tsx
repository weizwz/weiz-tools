'use client'

import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { Badge } from '@/components/ui/badge'
import { useI18n } from '@/lib/i18n'
import { Zap, Palette, ShieldCheck, Smartphone, Target, Layers, Mail, GitBranch, AtSign } from 'lucide-react'

export default function AboutPage() {
  const { t } = useI18n()

  const pillars = [
    { icon: Zap, title: t.about.speedTitle, desc: t.about.speedDesc },
    { icon: Palette, title: t.about.designTitle, desc: t.about.designDesc },
    { icon: ShieldCheck, title: t.about.privacyTitle, desc: t.about.privacyDesc },
    { icon: Smartphone, title: t.about.responsiveTitle, desc: t.about.responsiveDesc }
  ]

  return (
    <div className='min-h-screen flex flex-col bg-background text-foreground'>
      <Navbar />

      <main className='w-full pt-14 flex-1'>
        <div className='max-w-7xl mx-auto px-4 lg:px-8 border-x border-border min-h-[calc(100vh-3.5rem-3rem)] flex flex-col'>
          <section className='w-full pt-8 pb-7 border-b border-border animate-in fade-in-0 duration-200'>
            <div className='space-y-2'>
              <div className='inline-flex items-center gap-2 px-2 py-0.5 rounded bg-accent text-main'>
                <span className='w-1.5 h-1.5 rounded-full bg-main' />
                <span className='font-mono text-[11px] font-semibold tracking-[0.14em] uppercase'>{t.common.siteName}</span>
              </div>
              <h1 className='text-xl sm:text-2xl font-semibold tracking-tight text-foreground'>{t.about.title}</h1>
              <p className='text-xs sm:text-sm text-muted-foreground max-w-2xl leading-relaxed'>{t.about.subtitle}</p>
            </div>
          </section>

          <section className='py-7 border-b border-border'>
            <div className='card-style p-5 sm:p-6'>
              <h2 className='flex items-center gap-2 text-sm sm:text-[15px] font-semibold text-foreground mb-2'>
                <Target className='size-4 text-main' />
                <span>{t.about.missionTitle}</span>
              </h2>
              <p className='text-xs sm:text-sm text-muted-foreground leading-relaxed'>{t.about.missionDesc}</p>
            </div>
          </section>

          <section className='py-7 border-b border-border'>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5'>
              {pillars.map(({ icon: Icon, title, desc }) => (
                <div key={title} className='card-style p-5'>
                  <div className='w-8 h-8 rounded-md bg-accent border border-main/20 text-main flex items-center justify-center mb-3'>
                    <Icon className='w-4 h-4' />
                  </div>
                  <h3 className='text-sm font-semibold text-foreground mb-1.5'>{title}</h3>
                  <p className='text-xs text-muted-foreground leading-relaxed'>{desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section className='py-7 border-b border-border'>
            <h2 className='flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-muted-foreground mb-3'>
              <Layers className='size-4 text-main' />
              <span>{t.about.techStackTitle}</span>
            </h2>
            <div className='flex flex-wrap gap-2'>
              {['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'Radix UI', 'Lucide React', 'pnpm'].map((tech) => (
                <Badge
                  key={tech}
                  variant='secondary'
                  className='bg-secondary text-muted-foreground border border-border hover:text-main hover:border-main/40 px-2.5 py-1 text-xs font-mono rounded-md transition-colors'>
                  {tech}
                </Badge>
              ))}
            </div>
          </section>

          <section className='py-7 flex-1'>
            <div className='card-style p-5 sm:p-6'>
              <h2 className='flex items-center gap-2 text-sm sm:text-[15px] font-semibold text-foreground mb-2'>
                <Mail className='size-4 text-main' />
                <span>{t.about.contactTitle}</span>
              </h2>
              <p className='text-xs sm:text-sm text-muted-foreground leading-relaxed mb-3'>{t.about.contactDesc}</p>
              <div className='flex flex-wrap gap-x-6 gap-y-2 text-xs font-mono text-foreground pt-3 border-t border-border'>
                <span className='inline-flex items-center gap-1.5'>
                  <Mail className='size-3.5 text-main' />
                  hello@weiztools.com
                </span>
                <span className='inline-flex items-center gap-1.5'>
                  <GitBranch className='size-3.5 text-main' />
                  github.com/weiz
                </span>
                <span className='inline-flex items-center gap-1.5'>
                  <AtSign className='size-3.5 text-main' />
                  @weiztools
                </span>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  )
}