"use client";
import { renderFeedbackContent } from '../_utils/render-feedback-content'
import type { ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { DialogComponent, type DialogProps } from './Dialog'
import type { DialogAction } from './useDialogActions'

export type DialogRenderContent = ReactNode | (() => ReactNode)
export interface DialogConfig extends Omit<DialogProps,'ref' | 'children' | 'content' | 'title' | 'message' | 'footer'> {
  title?: DialogRenderContent
  message?: DialogRenderContent
  content?: DialogRenderContent
  footer?: boolean | DialogRenderContent
}
export type DialogUpdateConfig = Omit<DialogConfig,'title' | 'message' | 'footer' | 'beforeClose' | 'onGuardError' |
  'onOpen' | 'onOpened' | 'onClose' | 'onClosed' | 'onConfirm' | 'onCancel' | 'onClickOverlay' | 'onKeyEscape'> &
  { title?: string; message?: string }
export interface DialogReturn { close(): void; update(config: DialogUpdateConfig): void }
type Method = (config?: string | DialogConfig) => DialogReturn & Promise<DialogAction | void>
export type DialogMethod = Record<'open' | 'confirm' | 'alert' | 'info' | 'success' | 'warning' | 'error', Method>
export interface DialogService extends DialogMethod {
  close(): void
  setDefaultOptions(options: DialogConfig): void
  resetDefaultOptions(): void
}
const stack: DialogReturn[] = []
let defaults: DialogConfig = {}
function method(preset: DialogConfig = {}): Method {
  return (input = {}) => {
    if (typeof document === 'undefined' || !document.body) {
      return Object.assign(Promise.resolve(), { close() {}, update() {} })
    }
    let state: DialogConfig = { titleAlign: 'start', closable:false, simple:true, ...defaults, ...preset,
      ...(typeof input === 'string' ? { message: input } : input), open:true, unmountOnClose:true }
    const host = document.createElement('div')
    document.body.appendChild(host)
    const root = createRoot(host)
    let mounted = false
    let disposed = false
    let resolve!: (action: DialogAction) => void
    const promise = new Promise<DialogAction>(done => { resolve = done })
    function notify<Args extends unknown[]>(listener: ((...args: Args) => void) | undefined, ...args: Args) {
      if (!listener) return
      const view = host.ownerDocument.defaultView
      function report(error: unknown) {
        queueMicrotask(() => {
          if (typeof view?.reportError === 'function') view.reportError(error)
          else console.error(error)
        })
      }
      try {
        void Promise.resolve(listener(...args)).catch(report)
      } catch (error) {
        report(error)
      }
    }
    function finish() {
      if (disposed) return
      disposed = true
      const index = stack.indexOf(handle)
      if (index >= 0) stack.splice(index,1)
      host.remove()
      queueMicrotask(() => root.unmount())
      notify(state.onClosed)
    }
    function close() {
      if (disposed || !state.open) return
      resolve('close')
      state = { ...state, open:false }
      if (mounted) draw()
      else {
        notify(state.onClose)
        finish()
      }
    }
    function draw() {
      const { title, message, content, footer, onConfirm, onCancel, onOpen, onOpened, onClose, onOpenChange,
        onGuardError, onClickOverlay, onKeyEscape, ...props } = state
      root.render(<DialogComponent {...props} title={renderFeedbackContent(title)}
        footer={typeof footer === 'boolean' || footer == null ? footer ?? undefined : () => renderFeedbackContent(footer)}
        onOpen={() => { mounted = true; notify(onOpen) }}
        onOpened={() => notify(onOpened)}
        onOpenChange={value => { if (!value) close(); notify(onOpenChange, value) }}
        onConfirm={event => { resolve('confirm'); notify(onConfirm, event) }}
        onCancel={event => { resolve('cancel'); notify(onCancel, event) }}
        onClose={() => { resolve('close'); notify(onClose) }}
        onClosed={finish}
        onGuardError={(error, action) => notify(onGuardError, error, action)}
        onClickOverlay={event => notify(onClickOverlay, event)}
        onKeyEscape={event => notify(onKeyEscape, event)}>{renderFeedbackContent(content ?? message)}</DialogComponent>)
    }
    const handle = Object.assign(promise, { close, update(options: DialogUpdateConfig) {
      if (disposed || !state.open) return
      if (options.open === false) { state = {...state,...options,open:true}; close(); return }
      state = { ...state, ...options }
      draw()
    } })
    stack.push(handle)
    draw()
    return handle
  }
}
const service: DialogService = {
  open: method(), confirm: method({status:'warning'}),
  alert: method({cancelButton:false,overlayClosable:false,escToClose:false}),
  info: method({status:'info',cancelButton:false}), success: method({status:'success',cancelButton:false}),
  warning: method({status:'warning',cancelButton:false}), error: method({status:'danger',cancelButton:false}),
  close() { stack.at(-1)?.close() },
  setDefaultOptions(options) { defaults = {...options} },
  resetDefaultOptions() { defaults = {} },
}
export const Dialog = Object.assign(DialogComponent,service)
