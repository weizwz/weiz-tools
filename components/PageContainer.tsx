import type { ReactNode } from 'react'

export function PageContainer({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <main className='w-full pt-14 flex-1'>
      <div className='grid min-h-[calc(100vh-3.5rem-3rem)] grid-cols-1 lg:grid-cols-[1fr_2rem_minmax(0,80rem)_2rem_1fr] xl:grid-cols-[1fr_2.5rem_minmax(0,80rem)_2.5rem_1fr]'>
        <div className='hidden lg:block lg:col-start-2 border-l border-border striped-gutter' aria-hidden='true' />
        <div className={`lg:col-start-3 px-4 lg:px-8 border-x border-border flex flex-col min-w-0 ${className}`}>
          {children}
        </div>
        <div className='hidden lg:block lg:col-start-4 border-r border-border striped-gutter' aria-hidden='true' />
      </div>
    </main>
  )
}
