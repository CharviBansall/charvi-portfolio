'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

const TWEEN_MS = 800
const CLICK_MAX_MOVE = 6
const CLICK_MAX_MS = 400

/**
 * Rotatable 3D model (glTF/GLB) using Google's <model-viewer> web component.
 * Shows a plain loading box at the same height until the model has loaded.
 *
 * With `explodable`, the model's "Explode" animation is scrubbed between
 * closed (0) and open (1) when the viewer or the prompt button is clicked.
 */
export default function ModelViewer({
  src,
  alt,
  caption,
  orbit = '15deg 35deg auto',
  height = 'min(70vh, 560px)',
  className = 'mt-10',
  explodable = false,
}) {
  const [ready, setReady] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const [open, setOpen] = useState(false)
  const [everOpened, setEverOpened] = useState(false)

  const viewerRef = useRef(null)
  const durationRef = useRef(1.2)
  const posRef = useRef(0)
  const rafRef = useRef(0)
  const openRef = useRef(false)
  const pointerRef = useRef(null)

  useEffect(() => {
    let active = true
    import('@google/model-viewer').then(() => {
      if (active) setReady(true)
    })
    return () => {
      active = false
      cancelAnimationFrame(rafRef.current)
    }
  }, [])

  const prepareExplode = useCallback(
    (el) => {
      if (!explodable) return
      el.animationName = 'Explode'
      el.pause()
      const d = el.duration
      durationRef.current = d && Number.isFinite(d) && d > 0 ? d : 1.2
      posRef.current = 0
      el.currentTime = 0
    },
    [explodable]
  )

  const attachViewer = (el) => {
    viewerRef.current = el
    if (!el || el.__loadListener) return
    el.__loadListener = true
    const onLoad = () => {
      setLoaded(true)
      prepareExplode(el)
    }
    if (el.loaded) onLoad()
    el.addEventListener('load', onLoad)
  }

  const setPose = (el, pos) => {
    const d = durationRef.current
    el.currentTime = Math.min(Math.max(pos, 0) * d, d - 0.002)
  }

  const toggle = useCallback(() => {
    const el = viewerRef.current
    if (!explodable || !el || !el.loaded) return
    const next = !openRef.current
    openRef.current = next
    setOpen(next)
    if (next) setEverOpened(true)

    cancelAnimationFrame(rafRef.current)
    const from = posRef.current
    const to = next ? 1 : 0
    const start = performance.now()
    const step = (now) => {
      const k = Math.min((now - start) / TWEEN_MS, 1)
      const e = k * k * (3 - 2 * k)
      posRef.current = from + (to - from) * e
      setPose(el, posRef.current)
      if (k < 1) rafRef.current = requestAnimationFrame(step)
    }
    rafRef.current = requestAnimationFrame(step)

    el.cameraTarget = next ? 'auto 0.018m auto' : 'auto auto auto'
    const o = el.getCameraOrbit()
    el.cameraOrbit = `${o.theta}rad ${o.phi}rad ${next ? '165%' : '105%'}`
  }, [explodable])

  const onPointerDown = (ev) => {
    pointerRef.current = { x: ev.clientX, y: ev.clientY, t: performance.now() }
  }

  const onPointerUp = (ev) => {
    const p = pointerRef.current
    pointerRef.current = null
    if (!p) return
    const moved = Math.hypot(ev.clientX - p.x, ev.clientY - p.y)
    if (moved < CLICK_MAX_MOVE && performance.now() - p.t < CLICK_MAX_MS) toggle()
  }

  const stop = (ev) => ev.stopPropagation()

  return (
    <figure className={className}>
      <div
        className="relative overflow-hidden rounded-3xl border border-neutral-200/80 bg-gradient-to-b from-[#f4eedf] to-[#e7dec9]"
        style={{ height: height }}
        onPointerDown={explodable ? onPointerDown : undefined}
        onPointerUp={explodable ? onPointerUp : undefined}
      >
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
            {...(explodable ? { 'max-camera-orbit': 'auto auto 400%' } : {})}
            shadow-intensity="0.6"
            exposure="1.05"
            environment-image="neutral"
            style={{ position: 'relative', width: '100%', height: height, background: 'transparent' }}
          />
        ) : null}
        {explodable && loaded ? (
          <button
            type="button"
            onPointerDown={stop}
            onPointerUp={stop}
            onClick={(ev) => {
              ev.stopPropagation()
              toggle()
            }}
            aria-pressed={open}
            className={`absolute left-1/2 top-4 -translate-x-1/2 rounded-full border border-neutral-200 bg-white/85 px-4 py-1.5 text-sm font-medium text-neutral-800 shadow-sm backdrop-blur transition hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 ${
              !open && !everOpened ? 'animate-pulse' : ''
            }`}
          >
            {open ? 'Click to close' : 'Click to explore'}
          </button>
        ) : null}
        <span className="pointer-events-none absolute bottom-3 right-4 rounded-full bg-white/80 px-3 py-1 text-xs font-medium text-neutral-600 backdrop-blur">
          Drag to rotate · scroll to zoom
        </span>
      </div>
      {caption ? <figcaption className="mt-2 text-sm text-neutral-500">{caption}</figcaption> : null}
    </figure>
  )
}
