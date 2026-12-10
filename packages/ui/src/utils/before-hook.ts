export interface ActionGuardContext {
  signal: AbortSignal
  event?: Event
}
export type BeforeHookDone = (allowed?: boolean) => void
export type BeforeHookResult = boolean | void | Promise<boolean | void>
export function invokeBeforeHook(
  invoke: (done: BeforeHookDone) => BeforeHookResult,
  context: ActionGuardContext,
): Promise<boolean> {
  return new Promise((resolve, reject) => {
    let settled = false
    const cleanup = () => context.signal.removeEventListener('abort', cancel)
    const done: BeforeHookDone = (allowed = true) => {
      if (settled) {
        return
      }
      settled = true
      cleanup()
      resolve(allowed !== false)
    }
    const cancel = () => done(false)
    const fail = (error: unknown) => {
      if (settled) {
        return
      }
      settled = true
      cleanup()
      reject(error)
    }
    if (context.signal.aborted) {
      done(false)
      return
    }
    context.signal.addEventListener('abort', cancel, { once: true })
    try {
      const result = invoke(done)
      if (typeof result === 'boolean') {
        done(result)
      } else if (result && typeof result.then === 'function') {
        void Promise.resolve(result).then((value) => done(value !== false), fail)
      }
      // Synchronous void is the existing callback protocol: wait for done().
    } catch (error) {
      fail(error)
    }
  })
}
