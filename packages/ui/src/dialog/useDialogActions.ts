import { useLayoutEffect } from '../_utils/use-layout-effect'
import { useCallback, useRef, useState } from 'react'
import { invokeBeforeHook, type ActionGuardContext, type BeforeHookDone, type BeforeHookResult } from '../utils/before-hook'

export type DialogAction = 'confirm' | 'cancel' | 'close'
export type DialogBeforeClose = (payload: { action: DialogAction }, done: BeforeHookDone, context: ActionGuardContext) => BeforeHookResult
interface ActionOptions {
  open?: boolean
  defaultOpen?: boolean
  confirmDisabled?: boolean
  cancelDisabled?: boolean
  beforeClose?: DialogBeforeClose
  onGuardError?: (error: unknown, action: DialogAction) => void
  onConfirm?: (event: Event) => void
  onCancel?: (event: Event) => void
  commitClose(): void
}

export function useDialogActions(options: ActionOptions) {
  const [localOpen, setLocalOpen] = useState(options.defaultOpen ?? false)
  const open = options.open ?? localOpen
  const localRequest = useRef(localOpen)
  const latest = useRef(options)
  const active = useRef<AbortController | null>(null)
  const mounted = useRef(false)
  const opening = useRef<object | null>(null)
  const closing = useRef<object | null>(null)
  const [pending, setPending] = useState<DialogAction | null>(null)
  const retire = useCallback(() => {
    const controller = active.current
    if (!controller) return
    active.current = null
    setPending(null)
    controller.abort()
  }, [])
  useLayoutEffect(() => { latest.current = options })
  useLayoutEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
      retire()
    }
  }, [retire])
  useLayoutEffect(() => {
    opening.current = open ? {} : null
    return () => { opening.current = null }
  }, [open])
  useLayoutEffect(() => {
    retire()
  }, [open, options.beforeClose, options.confirmDisabled, options.cancelDisabled, retire])

  const isOpen = useCallback(() => latest.current.open ?? localRequest.current, [])

  const commit = useCallback((action: DialogAction, event?: Event) => {
    const session = opening.current
    if (!mounted.current || !session || !isOpen() || closing.current === session) return
    closing.current = session
    try {
      retire()
      if (opening.current !== session || !isOpen()) return
      if (action === 'confirm') latest.current.onConfirm?.(event ?? new Event('confirm'))
      else if (action === 'cancel') latest.current.onCancel?.(event ?? new Event('cancel'))
      if (opening.current !== session || !isOpen()) return
      if (latest.current.open === undefined) {
        localRequest.current = false
        setLocalOpen(false)
      }
      latest.current.commitClose()
    } finally {
      if (closing.current === session) closing.current = null
    }
  }, [isOpen, retire])
  const request = useCallback(async (action: DialogAction, event?: Event) => {
    const { beforeClose, confirmDisabled, cancelDisabled } = latest.current
    if (!mounted.current || !isOpen() || active.current || closing.current === opening.current ||
      (action === 'confirm' && confirmDisabled) || (action === 'cancel' && cancelDisabled)) return
    if (!beforeClose) return commit(action, event)
    const controller = new AbortController()
    active.current = controller
    setPending(action)
    const context = { signal: controller.signal, event }
    try {
      const allowed = await invokeBeforeHook(done => beforeClose({action},done,context), context)
      if (allowed && active.current === controller) {
        active.current = null
        setPending(null)
        commit(action,event)
      }
    } catch (error) {
      if (active.current === controller) {
        active.current = null
        setPending(null)
        latest.current.onGuardError?.(error,action)
      }
    } finally {
      if (active.current === controller) {
        active.current = null
        setPending(null)
      }
    }
  }, [commit, isOpen])
  return { open, isOpen, pending, request, close: () => commit('close') }
}
