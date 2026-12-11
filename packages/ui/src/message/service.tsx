"use client";
import { useLayoutEffect } from '../_utils/use-layout-effect'
import { useFeedbackSurface } from './useFeedbackSurface'
import { Fragment, type ComponentType, type PropsWithChildren } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MessageComponent, type MessageProps, type MessagePosition, type MessageInstance, type MessageStatus } from './Message'

type Id = string | number
export interface MessageOptions extends Omit<MessageProps, 'ref' | 'id' | 'onClose' | 'onClosed'> {
  contextWrapper?: ComponentType<PropsWithChildren>
  id?: Id
  onClose?: (id: Id) => void
  onClosed?: (id: Id) => void
}
export type MessageConfig = MessageOptions
export interface MessageReturn { close(): void }
export interface MessageItem extends MessageOptions { id: Id; open: boolean; revision: number }

interface Entry {
  id: Id
  key: number
  restartPending: boolean
  options: MessageOptions
  open: boolean
  instance: MessageInstance | null
}
interface Group {
  host: HTMLDivElement
  root: Root
  position: MessagePosition
  entries: Map<Id, Entry>
}

const groups = new Set<Group>()
const defaults: MessageOptions = { position: 'top', status: 'default', variant: 'default', loading: false, overlay: false, overlayClass: undefined, overlayStyle: undefined, duration: 3000,
  showIcon: true, closable: false, pauseOnHover: false, resetOnUpdate: false, closeButtonAriaLabel: 'Close message' }
let configured = defaults
let serial = 0

function notify<Args extends unknown[]>(group: Group, listener: ((...args: Args) => void) | undefined, ...args: Args) {
  if (!listener) return
  const view = group.host.ownerDocument.defaultView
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

function finish(group: Group, entry: Entry) {
  if (entry.open || group.entries.get(entry.id) !== entry) return
  group.entries.delete(entry.id)
  notify(group, entry.options.onClosed, entry.id)
  if (group.entries.size) render(group)
  else if (groups.delete(group)) {
    group.host.remove()
    queueMicrotask(() => group.root.unmount())
  }
}

function close(group: Group, entry: Entry) {
  if (!entry.open || group.entries.get(entry.id) !== entry) return false
  entry.open = false
  if (entry.instance) render(group)
  else finish(group, entry)
  return true
}

function render(group: Group) {
  group.root.render(<MessageList group={group}/>)
}
function MessageList({ group }: { group: Group }) {
  useFeedbackSurface(group.host, false)
  useLayoutEffect(() => {
    for (const entry of group.entries.values()) {
      if (!entry.restartPending) continue
      entry.restartPending = false
      if (entry.open) entry.instance?.restartTimer()
    }
  })
  return <div className={'mp-message-list mp-message-list-'+group.position}>
    {[...group.entries.values()].map(entry => {
      const { contextWrapper: Wrapper = Fragment, id: _id, ...props } = entry.options
      return <Wrapper key={entry.key}><MessageComponent {...props} open={entry.open} popupContainer={false}
        ref={node => { entry.instance = node }}
        onOpen={() => notify(group, entry.options.onOpen)} onOpened={() => notify(group, entry.options.onOpened)}
        onOpenChange={open => {
          if (open || close(group, entry)) notify(group, entry.options.onOpenChange, open)
        }}
        onClose={() => notify(group, entry.options.onClose, entry.id)} onClosed={() => finish(group,entry)}/></Wrapper>
    })}
  </div>
}

function groupFor(target: HTMLElement, position: MessagePosition) {
  for (const group of groups) if (group.host.parentElement === target && group.position === position) return group
  const host = target.ownerDocument.createElement('div')
  host.dataset.cardFeedbackHost = ''
  target.appendChild(host)
  const group: Group = { host, root: createRoot(host), position, entries: new Map() }
  groups.add(group)
  return group
}

function normalize(input: MessageOptions | string) {
  return typeof input === 'string' ? { content: input } : input
}
function show(input: MessageOptions | string = {}): MessageReturn {
  if (typeof document === 'undefined') return { close() {} }
  const options = { ...configured, ...normalize(input) }
  let target = document.body
  if (typeof options.popupContainer === 'string') {
    try { target = document.querySelector<HTMLElement>(options.popupContainer) ?? target } catch { /* Use the default container. */ }
  } else if (options.popupContainer) target = options.popupContainer
  if (!target) return { close() {} }
  const group = groupFor(target,options.position ?? 'top')
  let id = options.id
  if (id == null) do { id = '__message_'+ ++serial } while (group.entries.has(id))
  const existing = group.entries.get(id)
  const entry = existing ?? { id, key: ++serial, options, open: true, restartPending: false, instance: null }
  entry.options = { ...entry.options, ...options }
  entry.open = true
  entry.restartPending = Boolean(existing && entry.options.resetOnUpdate)
  group.entries.set(id,entry)
  render(group)
  let used = false
  return { close() { if (!used) { used = true; close(group,entry) } } }
}
function method(status: MessageStatus) {
  return (input: MessageOptions | string = {}) => {
    const options = normalize(input)
    return show({ ...options, status })
  }
}
export const Message = Object.assign(show, {
  Component: MessageComponent, primary: method('primary'), info: method('info'), success: method('success'), warning: method('warning'),
  error: method('danger'), loading(input: MessageOptions | string = {}) {
    const options = normalize(input)
    return show({ ...options, loading: true, duration: options.duration ?? 0 })
  },
  clear(position?: MessagePosition) {
    const pending = [...groups].filter(group => !position || group.position === position)
      .map(group => ({group, entries: [...group.entries.values()]}))
    for (const {group, entries} of pending)
      for (const entry of entries) close(group,entry)
  },
  setDefaultOptions(options: MessageOptions) { configured = { ...defaults, ...options } },
  resetDefaultOptions() { configured = defaults },
})
export type MessageMethod = typeof Message
