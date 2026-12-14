'use client'

import { useEffect, useState } from 'react'

/**
 * Rotatable 3D model (glTF/GLB) using Google's <model-viewer> web component.
 * Shows the poster image until the model has loaded.
 */
export default function ModelViewer({ src, poster, alt, caption, orbit = '20deg 60deg auto', className = 'mt-10' }) {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let active = true
    import('@google/model-viewer').then(() => {
      if (active) setReady(true)
    })
    return () => {
      active = false
    }
  }, [])

  return (
    <figure className={className}>
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-[#e9e7f3] to-[#c9c6da]">
        {ready ? (
          <model-viewer
            src={src}
            poster={poster}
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
            style={{ width: '100%', height: 'min(70vh, 560px)', background: 'transparent' }}
          />
        ) : !poster ? (
          <div style={{ height: 'min(70vh, 560px)' }} />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={poster}
            alt={alt}
            className="mx-auto block w-full object-contain"
            style={{ height: 'min(70vh, 560px)' }}
          />
        )}
        <span className="pointer-events-none absolute bottom-3 right-4 rounded-full bg-white/80 px-3 py-1 text-xs font-medium text-neutral-600 backdrop-blur">
          Drag to rotate · scroll to zoom
        </span>
      </div>
      {caption ? <figcaption className="mt-2 text-sm text-neutral-500">{caption}</figcaption> : null}
    </figure>
  )
}
