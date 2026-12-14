'use client'

import { useEffect, useState } from 'react'

/**
 * Rotatable 3D model (glTF/GLB) using Google's <model-viewer> web component.
 * Shows a plain loading box at the same height until the model has loaded.
 */
export default function ModelViewer({ src, alt, caption, orbit = '15deg 35deg auto', height = 'min(70vh, 560px)', className = 'mt-10' }) {
  const [ready, setReady] = useState(false)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    let active = true
    import('@google/model-viewer').then(() => {
      if (active) setReady(true)
    })
    return () => {
      active = false
    }
  }, [])

  const attachViewer = (el) => {
    if (!el || el.__loadListener) return
    el.__loadListener = true
    if (el.loaded) setLoaded(true)
    el.addEventListener('load', () => setLoaded(true))
  }

  return (
    <figure className={className}>
      <div className="relative overflow-hidden rounded-3xl border border-neutral-200/80 bg-gradient-to-b from-[#f4eedf] to-[#e7dec9]" style={{ height: height }}>
        {!loaded ? (
          <span className="pointer-events-none absolute inset-0 flex items-center justify-center text-sm text-neutral-500">
            Loading 3D model…
          </span>
        ) : null}
        {ready ? (
          <model-viewer
            ref={attachViewer}
            src={src}
            alt={alt}
            camera-controls=""
            touch-action="pan-y"
            auto-rotate=""
            auto-rotate-delay="1500"
            rotation-per-second="20deg"
            interaction-prompt="auto"
            camera-orbit={orbit}
            shadow-intensity="0.6"
            exposure="1.05"
            environment-image="neutral"
            style={{ position: 'relative', width: '100%', height: height, background: 'transparent' }}
          />
        ) : null}
        <span className="pointer-events-none absolute bottom-3 right-4 rounded-full bg-white/80 px-3 py-1 text-xs font-medium text-neutral-600 backdrop-blur">
          Drag to rotate · scroll to zoom
        </span>
      </div>
      {caption ? <figcaption className="mt-2 text-sm text-neutral-500">{caption}</figcaption> : null}
    </figure>
  )
}
