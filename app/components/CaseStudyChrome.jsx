'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'

/** Thin reading-progress bar pinned to the top of the page. */
export function ReadingProgress() {
  const barRef = useRef(null)

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const doc = document.documentElement
      const max = doc.scrollHeight - window.innerHeight
      const p = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-50 h-0.5">
      <div
        ref={barRef}
        className="h-full origin-left bg-orange-400"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  )
}

function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0])
  const key = ids.join('|')

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const line = window.innerHeight * 0.3
      let current = ids[0]
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= line) current = id
      }
      setActive(current)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])

  return active
}

/**
 * Section navigation with scroll-spy.
 * Desktop: sticky rail on the left, grouped by chapter.
 * Mobile: horizontally scrolling pills under the header.
 */
export function SectionNav({ items, variant = 'rail' }) {
  const active = useActiveSection(items.map((item) => item.id))
  const pillsRef = useRef(null)

  useEffect(() => {
    if (variant !== 'pills') return
    const wrap = pillsRef.current
    const el = wrap?.querySelector(`[data-id="${active}"]`)
    if (!wrap || !el) return
    wrap.scrollTo({
      left: el.offsetLeft - wrap.clientWidth / 2 + el.clientWidth / 2,
      behavior: 'smooth',
    })
  }, [active, variant])

  if (variant === 'pills') {
    return (
      <nav
        ref={pillsRef}
        aria-label="Sections"
        className="no-scrollbar flex gap-1.5 overflow-x-auto px-4 pb-3 sm:px-6"
      >
        {items.map((item) => (
          <a
            key={item.id}
            data-id={item.id}
            href={`#${item.id}`}
            className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium transition-colors ${
              active === item.id
                ? 'bg-neutral-900 text-white'
                : 'bg-white/70 text-neutral-600 hover:bg-white'
            }`}
          >
            {item.label}
          </a>
        ))}
      </nav>
    )
  }

  let lastChapter = null

  return (
    <nav aria-label="Sections" className="text-sm">
      <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-neutral-400">
        On this page
      </p>
      <ul className="border-l border-neutral-200">
        {items.map((item) => {
          const showChapter = item.chapter && item.chapter !== lastChapter
          lastChapter = item.chapter ?? lastChapter
          const isActive = active === item.id
          return (
            <li key={item.id}>
              {showChapter ? (
                <p className="pb-1 pl-4 pt-4 text-[11px] font-semibold uppercase tracking-widest text-neutral-400 first:pt-0">
                  {item.chapter}
                </p>
              ) : null}
              <a
                href={`#${item.id}`}
                aria-current={isActive ? 'true' : undefined}
                className={`-ml-px block border-l-2 py-1.5 pl-4 transition-colors ${
                  isActive
                    ? 'border-orange-400 font-medium text-neutral-900'
                    : 'border-transparent text-neutral-500 hover:border-neutral-300 hover:text-neutral-800'
                }`}
              >
                {item.label}
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

/** Fades and lifts its children into place the first time they scroll into view. */
export function Reveal({ children, className = '', as: Tag = 'div', ...rest }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setShown(true)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShown(true)
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <Tag
      ref={ref}
      className={`transition-all duration-700 ease-out motion-reduce:transition-none ${
        shown ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
      } ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  )
}

/** Image that opens full-screen when clicked, for drawings and schematics. */
export function ZoomImage({ src, alt, caption, className, sizes, frameClassName = '' }) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (ev) => {
      if (ev.key === 'Escape') setOpen(false)
    }
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Enlarge image: ${alt}`}
        className={`group relative block w-full cursor-zoom-in overflow-hidden text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 ${frameClassName}`}
      >
        <Image src={src} alt={alt} width={1600} height={1200} className={className} sizes={sizes} />
        <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-neutral-900/70 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 backdrop-blur transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
          Click to enlarge
        </span>
      </button>
      {open ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[60] flex cursor-zoom-out flex-col items-center justify-center bg-neutral-950/90 p-4 backdrop-blur-sm sm:p-8"
        >
          <button
            type="button"
            autoFocus
            onClick={() => setOpen(false)}
            className="absolute right-4 top-4 rounded-full bg-white/10 px-3 py-1.5 text-sm font-medium text-white hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Close ✕
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={alt}
            className="max-h-[86vh] max-w-full rounded-lg bg-white object-contain shadow-2xl"
          />
          {caption ? <p className="mt-3 text-center text-sm text-neutral-300">{caption}</p> : null}
        </div>
      ) : null}
    </>
  )
}
