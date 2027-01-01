"use client";
import { withPropsDefaults } from '../_utils/with-props-defaults'
import { useLayoutEffect } from '../_utils/use-layout-effect'
import { forwardRef, createContext, useCallback, useContext, useImperativeHandle, useRef, useState } from 'react'
import type { HTMLAttributes, ReactNode, Ref } from 'react'
import Affix from '../affix'
import { readAffixOffset } from '../affix/offset'
import { miscDefaults } from '../locale/defaults/misc'
import { useI18n } from '../locale/runtime'
import { resolveTarget } from '../utils/scroll-target'
import { createIndexScrollTask } from './scroll-task'

type Name = string | number
type Entry = { node: HTMLDivElement; origin: HTMLElement; name: Name; key: number }
export interface IndexBarScrollToOptions { event?: boolean }
export interface IndexBarInstance { scrollTo(index: Name, options?: IndexBarScrollToOptions): void }
export type IndexAnchorInstance = HTMLDivElement
export interface IndexBarProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'onClick'> {
  ref?: Ref<IndexBarInstance>
  sticky?: boolean
  stickyOffsetTop?: string | number
  stickyCssMode?: boolean
  hideList?: boolean
  zIndex?: string | number
  highlightColor?: string
  duration?: number | string
  onChange?: (index: Name) => void
  onClick?: (index: Name) => void
  renderAnchorName?: (index: Name) => ReactNode
}
export interface IndexAnchorProps extends HTMLAttributes<HTMLDivElement> {
  ref?: Ref<HTMLDivElement>
  index?: Name
}
export const indexBarProps = {
  sticky: { type: Boolean, default: true }, stickyOffsetTop: { type: [String, Number], default: 0 },
  stickyCssMode: Boolean, hideList: Boolean, zIndex: { type: [Number, String], default: 1 },
  highlightColor: String, duration: { type: [Number, String], default: 0 },
} as const
export const indexAnchorProps = { index: [Number, String] } as const

interface BarContext {
  register(node: HTMLDivElement, name: Name, origin: HTMLElement): () => void
  sticky: boolean
  stickyOffsetTop: string | number
  stickyCssMode: boolean
  zIndex: string | number
  active?: Name
}
const Context = createContext<BarContext | null>(null)
const AnchorControl = forwardRef<IndexAnchorInstance, IndexAnchorProps>(function IndexAnchor({ index, children, className, ...attrs }, ref) {
  const context = useContext(Context)
  const node = useRef<HTMLDivElement>(null)
  const marker = useRef<HTMLSpanElement>(null)
  const register = context?.register
  useImperativeHandle(ref, () => node.current!)
  useLayoutEffect(() => {
    const element = node.current
    if (index == null || !element) return
    const origin = context?.sticky ? marker.current ?? element.closest<HTMLElement>('.mp-affix') : element
    return register?.(element, index, origin ?? element)
  }, [register, index, context?.sticky, context?.stickyCssMode])
  const content = <div {...attrs} ref={node} className={['mp-index-anchor',className].filter(Boolean).join(' ')}>{children ?? index}</div>
  return context?.sticky ? <>
    {context.stickyCssMode && <span ref={marker} aria-hidden="true" style={{ position: "absolute", width: 0, height: 0, pointerEvents: "none" }} />}
    <Affix offsetTop={context.stickyOffsetTop} zIndex={context.zIndex}
    cssMode={context.stickyCssMode} disabled={!context.stickyCssMode && context.active !== index}>{content}</Affix></> : content
})
export const IndexAnchor = withPropsDefaults<IndexAnchorProps, IndexAnchorInstance>(AnchorControl, indexAnchorProps)

const IndexBarRoot = forwardRef<IndexBarInstance, IndexBarProps>(function IndexBarRoot({ sticky = true, stickyOffsetTop = 0, stickyCssMode = false, hideList,
  zIndex = 1, highlightColor, duration = 0, onChange, onClick, renderAnchorName, children, className, ...attrs }, ref) {
  const { t } = useI18n(miscDefaults)
  const root = useRef<HTMLDivElement>(null)
  const registry = useRef(new Map<HTMLDivElement, Entry>())
  const keys = useRef(new WeakMap<HTMLDivElement, number>())
  const sequence = useRef(0)
  const [entries, setEntries] = useState<Entry[]>([])
  const [active, setActive] = useState<Name>()
  const selected = useRef<Entry | undefined>(undefined)
  const restoreSelection = useRef<{ entry: Entry; superseded: boolean } | undefined>(undefined)
  const running = useRef<ReturnType<typeof createIndexScrollTask> | undefined>(undefined)
  const handlers = useRef({ onChange, onClick })
  useLayoutEffect(() => { handlers.current = { onChange, onClick } })
  const orderedEntries = useCallback(() => [...registry.current.values()].sort((a,b) =>
    a.node.compareDocumentPosition(b.node) & 4 ? -1 : 1), [])
  const sync = useCallback(() => {
    const next = orderedEntries()
    setEntries(old => old.length === next.length && old.every((v,i) => v === next[i]) ? old : next)
  }, [orderedEntries])
  const register = useCallback((node: HTMLDivElement, name: Name, origin: HTMLElement) => {
    const key = keys.current.get(node) ?? ++sequence.current
    keys.current.set(node, key)
    registry.current.set(node, { node, origin, name, key })
    sync()
    return () => { registry.current.delete(node); sync() }
  }, [sync])
  useLayoutEffect(() => {
    const element = root.current!
    const view = element.ownerDocument.defaultView!
    const observer = new view.MutationObserver(sync)
    observer.observe(element, { childList: true, subtree: true })
    return () => {
      const entry = selected.current
      restoreSelection.current = entry ? { entry, superseded: false } : undefined
      observer.disconnect()
      running.current?.cancel()
      running.current = undefined
    }
  }, [sync])
  function choose(entry: Entry, notify: boolean) {
    const changed = selected.current?.name !== entry.name
    selected.current = entry
    setActive(entry.name)
    if (changed && notify) handlers.current.onChange?.(entry.name)
  }
  useLayoutEffect(() => {
    const el = root.current!
    const target = resolveTarget(el)
    if (!target) return
    function scroll() {
      if (running.current || !target) return
      const top = ('getBoundingClientRect' in target ? target.getBoundingClientRect().top : 0) + readAffixOffset(stickyOffsetTop, el)
      const entry = [...entries].reverse().find(item => item.origin.getBoundingClientRect().top <= top)
      if (entry) choose(entry,true)
    }
    target.addEventListener('scroll', scroll, { passive: true })
    return () => target.removeEventListener('scroll',scroll)
  }, [entries, stickyOffsetTop])

  async function move(name: Name, manual: boolean, options?: IndexBarScrollToOptions) {
    const el = root.current
    if (!el) return
    const view = el.ownerDocument.defaultView
    const target = resolveTarget(el)
    if (!view || !target) return
    const previous = running.current
    if (manual) {
      handlers.current.onClick?.(name)
      if (root.current !== el || running.current !== previous || (!previous && selected.current?.name === name)) return
    }
    const restore = restoreSelection.current
    if (restore) restore.superseded = true
    previous?.cancel()
    const task = createIndexScrollTask(view, () => running.current === task && root.current === el)
    running.current = task
    try {
      if (!manual && !await task.frames(1)) return
      const entry = (restore ? orderedEntries() : entries).find(item => item.name === name)
      if (!entry || !task.valid()) return
      const y = 'scrollY' in target ? target.scrollY : target.scrollTop - target.getBoundingClientRect().top
      const top = y + entry.origin.getBoundingClientRect().top - readAffixOffset(stickyOffsetTop, el)
      const left = 'scrollX' in target ? target.scrollX : target.scrollLeft
      choose(entry, options?.event !== false)
      if (task.valid() && await task.scroll(target, left, top, Number(duration))) await task.frames(2)
    } finally {
      if (running.current === task) running.current = undefined
    }
  }
  const moveCommand = useRef(move)
  useLayoutEffect(() => { moveCommand.current = move })
  useLayoutEffect(() => {
    const previous = selected.current
    const restore = restoreSelection.current
    if (restore && (registry.current.size !== entries.length ||
      entries.some(entry => registry.current.get(entry.node) !== entry))) return

    restoreSelection.current = undefined
    if (!restore?.superseded) {
      running.current?.cancel()
      running.current = undefined
    }
    const next = entries.find(entry => entry.node === previous?.node) ??
      (restore && entries.find(entry => entry.name === restore.entry.name))
    selected.current = next
    setActive(next?.name)
    if (restore && !restore.superseded && next) void moveCommand.current(next.name, false, { event: false })
  }, [entries])
  useImperativeHandle(ref, () => ({
    scrollTo(index, options) { void moveCommand.current(index, false, options) },
  }), [])
  return <Context.Provider value={{ register, sticky, stickyCssMode, stickyOffsetTop, zIndex, active }}>
    <div {...attrs} ref={root} className={['mp-index-bar',className].filter(Boolean).join(' ')}>
      <nav className="mp-index-bar__anchor-list-container" aria-label={t('indexBar.navigation','Index navigation')} style={{ zIndex: Number(zIndex)+2 }}>
        <ul className="mp-index-bar__anchor-list" style={{ display: hideList ? 'none' : 'block' }}>
          {entries.map(entry => <li key={entry.key} className={'mp-index-bar__anchor-item'+(active===entry.name?' mp-index-bar__anchor-item--active':'')}
            style={{ color: active === entry.name ? highlightColor : undefined }}>
            <button type="button" className="mp-index-bar__anchor-button" aria-current={active === entry.name ? 'location' : undefined}
              onClick={() => void move(entry.name,true)}>{renderAnchorName?.(entry.name) ?? entry.name}</button>
          </li>)}
        </ul>
      </nav>
      {children}
    </div>
  </Context.Provider>
})
export const IndexBar = Object.assign(withPropsDefaults<IndexBarProps, IndexBarInstance>(IndexBarRoot, indexBarProps), { Anchor: IndexAnchor })
