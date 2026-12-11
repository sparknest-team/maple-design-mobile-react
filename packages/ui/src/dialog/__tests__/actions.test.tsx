import { act, renderHook } from '@testing-library/react'
import { expect, it, vi } from 'vitest'
import { useDialogActions, type DialogBeforeClose } from '../useDialogActions'

it('forwards the triggering event, serializes requests and emits the action before close', async () => {
  const events: unknown[] = []
  const guard = vi.fn<DialogBeforeClose>(() => {})
  const view = renderHook(() => useDialogActions({ open:true, beforeClose:guard,
    onConfirm:e => events.push(e), commitClose:() => events.push('close') }))
  const event = new Event('click')
  act(() => { void view.result.current.request('confirm',event); void view.result.current.request('cancel') })
  expect(view.result.current.pending).toBe('confirm')
  expect(guard).toHaveBeenCalledTimes(1)
  expect(guard.mock.calls[0][2].event).toBe(event)
  await act(async () => guard.mock.calls[0][1]())
  expect(events).toEqual([event,'close'])
  expect(view.result.current.pending).toBeNull()
})

it('aborts a replaced guard and ignores its late callback; imperative close bypasses the new guard', async () => {
  const original = vi.fn<DialogBeforeClose>(()=>{}), replacement = vi.fn<DialogBeforeClose>(()=>{})
  const close = vi.fn(), cancel = vi.fn()
  const view = renderHook(({guard}) => useDialogActions({open:true, beforeClose:guard, onCancel:cancel, commitClose:close}),
    {initialProps:{guard:original}})
  act(() => { void view.result.current.request('cancel') })
  view.rerender({guard:replacement})
  expect(original.mock.calls[0][2].signal.aborted).toBe(true)
  await act(async () => original.mock.calls[0][1](true))
  act(() => { void view.result.current.request('cancel'); view.result.current.close() })
  expect(replacement.mock.calls[0][2].signal.aborted).toBe(true)
  await act(async () => replacement.mock.calls[0][1](true))
  expect(cancel).not.toHaveBeenCalled()
  expect(close).toHaveBeenCalledOnce()
})

it('permits retry after a rejection, respects disabled actions and retires on unmount', async () => {
  const error = Error('offline'), failed = vi.fn(), close = vi.fn()
  const guard = vi.fn<DialogBeforeClose>().mockRejectedValueOnce(error).mockReturnValueOnce(false).mockImplementation(()=>{})
  const view = renderHook(() => useDialogActions({open:true, confirmDisabled:true, beforeClose:guard, onGuardError:failed, commitClose:close}))
  await act(async () => view.result.current.request('confirm'))
  expect(guard).not.toHaveBeenCalled()
  await act(async () => view.result.current.request('cancel'))
  expect(failed).toHaveBeenCalledWith(error,'cancel')
  await act(async () => view.result.current.request('cancel'))
  act(() => { void view.result.current.request('close') })
  const retained = view.result.current
  view.unmount()
  expect(guard.mock.calls[2][2].signal.aborted).toBe(true)
  retained.close()
  expect(close).not.toHaveBeenCalled()
})
