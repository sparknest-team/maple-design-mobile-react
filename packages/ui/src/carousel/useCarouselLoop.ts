import { useLayoutEffect } from '../_utils/use-layout-effect'
import { useState, type RefObject } from 'react'
import { requiresSlideClone, type carouselLayout } from './layout'

interface Motion {
  index: number
  geometry: string
  canonical: number
  destination: number
  start?: number
  snap: boolean
}

interface LoopOptions {
  index: number
  offset: number
  cycle: number
  viewport: number
  layout: ReturnType<typeof carouselLayout>
  geometry: string
  enabled: boolean
  track: RefObject<HTMLDivElement | null>
  moveSpeed?: number
  vertical: boolean
  sign: number
}

function trackPosition(transform: string | undefined, vertical: boolean, sign: number, fallback: number) {
  const matrix = transform?.match(/^matrix(3d)?\((.+)\)$/)
  if (!matrix) return fallback
  const translation = Number(matrix[2]?.split(',')[matrix[1] ? (vertical ? 13 : 12) : (vertical ? 5 : 4)])
  return Number.isFinite(translation) ? -translation * sign : fallback
}

// Use the on-screen position when a new navigation interrupts a transition.
export function useCarouselLoop({ index, offset, cycle, viewport, layout, geometry, enabled, track, moveSpeed, vertical, sign }: LoopOptions) {
  const [motion, setMotion] = useState<Motion>({ index, geometry, canonical: offset, destination: offset, snap: false })
  useLayoutEffect(() => {
    if (motion.geometry === geometry && motion.index === index) return
    const next: Motion = { index, geometry, canonical: offset, destination: offset, snap: false }
    if (enabled && motion.geometry === geometry && cycle > 0 && layout.sizes.length > 1) {
      const el = track.current
      const transform = el?.ownerDocument.defaultView?.getComputedStyle(el)?.transform
      const from = trackPosition(transform, vertical, sign, motion.destination)
      const last = layout.sizes.length - 1
      const turns = Math.round((motion.destination - motion.canonical) / cycle)
      let destination = offset + turns * cycle
      if (motion.index === last && index === 0) destination += cycle
      else if (motion.index === 0 && index === last) destination -= cycle
      if (requiresSlideClone(layout, from, destination, viewport, cycle)) next.snap = true
      else {
        next.start = from
        next.destination = destination
      }
    }
    setMotion(next)
  }, [index, geometry, offset, enabled, cycle, viewport, layout, track, vertical, sign, motion])

  useLayoutEffect(() => {
    if (motion.geometry !== geometry || motion.index !== index) return
    const el = track.current
    const win = el?.ownerDocument.defaultView
    if (!win || !el) return
    let live = true
    let timer: number | undefined
    let animation: number | undefined
    const update = (next: Motion) => {
      if (live) {
        live = false
        setMotion(current => current === motion ? next : current)
      }
    }
    if (motion.snap) {
      let firstFrame = true
      animation = win.requestAnimationFrame(() => {
        if (!live || !firstFrame) return
        firstFrame = false
        animation = win.requestAnimationFrame(() => update({ ...motion, snap: false }))
      })
    } else if (motion.start !== undefined) {
      const raw = win.getComputedStyle(el).transitionDuration.split(',')[0].trim()
      const duration = parseFloat(raw) * (raw.endsWith('ms') ? 1 : 1000)
      const ms = Number.isFinite(moveSpeed) ? moveSpeed! : Number.isFinite(duration) ? duration : 180
      timer = win.setTimeout(() => update({ index, geometry, canonical: offset, destination: offset, snap: true }), Math.max(0, ms))
    }
    return () => {
      live = false
      win.clearTimeout(timer)
      if (animation !== undefined) win.cancelAnimationFrame(animation)
    }
  }, [motion, geometry, index, moveSpeed, offset, track])
  return motion
}
