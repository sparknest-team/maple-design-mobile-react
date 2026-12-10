import { cancelFrame, requestFrame } from './dom'
import { clamp } from './number'

export type MotionState = 'running' | 'paused' | 'pending' | 'finished'

interface MotionOptions {
  from: number
  to: number
  duration?: number
  frame?: (frame: { value: number; done: boolean }) => void
  timingFunction?: (progress: number) => number
  onStateChange?: (state: MotionState) => void
}

export function motion(options: MotionOptions) {
  const { from, to, duration = 300, timingFunction, frame, onStateChange } = options
  const timed = duration > 0 && Number.isFinite(duration)
  let phase: MotionState = 'pending'
  let origin: number | undefined
  let pausedAt: number | undefined
  let inactive = 0
  let generation = 0
  let handle: number | undefined

  function transition(next: MotionState) {
    phase = next
    onStateChange?.(next)
  }

  function schedule() {
    const token = ++generation
    handle = requestFrame(() => paint(token))
  }

  function paint(token: number) {
    if (token !== generation || phase !== 'running') return
    handle = undefined
    const elapsed = performance.now() - origin! - inactive
    const fraction = timed ? clamp(elapsed / duration, 0, 1) : 1
    const eased = timingFunction ? timingFunction(fraction) : fraction
    if (token !== generation) return
    if (fraction === 1) {
      transition('finished')
      if (token === generation) frame?.({ value: to, done: true })
      return
    }
    frame?.({ value: (to - from) * eased + from, done: false })
    if (token === generation) schedule()
  }

  function start() {
    if (phase !== 'paused' && phase !== 'pending') {
      return
    }
    const now = performance.now()
    origin ??= now
    if (pausedAt !== undefined) {
      inactive += now - pausedAt
    }
    pausedAt = undefined
    schedule()
    transition('running')
  }

  function pause() {
    if (phase === 'running') {
      generation++
      cancelFrame(handle)
      handle = undefined
      pausedAt = performance.now()
      transition('paused')
    }
  }

  function reset() {
    generation++
    cancelFrame(handle)
    handle = pausedAt = origin = undefined
    inactive = 0
    transition('pending')
  }

  return { start, pause, reset, getState: (): MotionState => phase }
}
