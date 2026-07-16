'use client'

import { useCallback, useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

function DrawingPlaceholder({ label = 'Drawing' }) {
  return (
    <div className="flex aspect-[4/3] w-full items-center justify-center border border-neutral-200 bg-neutral-50">
      <span className="text-xs font-medium uppercase tracking-widest text-neutral-300">
        {label}
      </span>
    </div>
  )
}

function DrawingLightbox({ image, onClose }) {
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  if (!image) return null

  const width = image.width ?? 2400
  const height = image.height ?? 1552

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={image.alt}
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-xl text-white transition-colors hover:bg-white/20"
        aria-label="Close"
      >
        ✕
      </button>
      <figure
        className="relative max-h-full max-w-full"
        onClick={(e) => e.stopPropagation()}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image.src}
          alt={image.alt}
          width={width}
          height={height}
          className="max-h-[92vh] w-auto max-w-[min(96vw,2400px)] object-contain"
          draggable={false}
        />
        {image.alt ? (
          <figcaption className="mt-3 text-center text-xs text-white/60">{image.alt}</figcaption>
        ) : null}
      </figure>
    </div>
  )
}

function ClickableDrawing({ image, priority = false, className = '' }) {
  const [open, setOpen] = useState(false)
  const close = useCallback(() => setOpen(false), [])

  const width = image.width ?? 1200
  const height = image.height ?? 900

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`group block w-full cursor-zoom-in overflow-hidden border border-neutral-200 bg-white text-left transition-shadow hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 ${className}`}
        aria-label={`Enlarge ${image.alt}`}
      >
        <Image
          src={image.src}
          alt={image.alt}
          width={width}
          height={height}
          className="h-auto w-full transition-transform duration-300 group-hover:scale-[1.02]"
          sizes={
            priority
              ? '(max-width: 1024px) 100vw, 50vw'
              : '(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw'
          }
          priority={priority}
        />
      </button>
      {open ? <DrawingLightbox image={image} onClose={close} /> : null}
    </>
  )
}

export default function GdtCaseStudy({ page }) {
  const gallery = page.gallery ?? []

  return (
    <main className="min-h-screen bg-white">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14 lg:px-10">
        <Link
          href="/"
          className="text-sm text-neutral-500 transition-colors hover:text-neutral-900"
        >
          ← Home
        </Link>

        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-x-14 lg:gap-y-10">
          <figure className="w-full">
            {page.featuredImage ? (
              <ClickableDrawing image={page.featuredImage} priority />
            ) : (
              <DrawingPlaceholder label="Featured drawing" />
            )}
          </figure>

          <div className="lg:pt-1">
            <h1 className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
              {page.title}
            </h1>
            {page.subtitle ? (
              <p className="mt-4 text-base leading-relaxed text-neutral-800 sm:text-lg">
                {page.subtitle}
              </p>
            ) : null}
            {page.school ? (
              <p className="mt-3 text-base text-neutral-800">{page.school}</p>
            ) : null}
          </div>

          <div>
            <p className="text-base leading-relaxed text-neutral-800">
              <span className="font-bold">Skills:</span> {page.skills}
            </p>
          </div>

          <div>
            {page.description ? (
              <p className="text-base leading-relaxed text-neutral-800">{page.description}</p>
            ) : null}
          </div>
        </div>

        {gallery.length > 0 ? (
          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.map((image) => (
              <figure key={image.src}>
                <ClickableDrawing image={image} />
              </figure>
            ))}
          </div>
        ) : null}
      </div>
    </main>
  )
}
