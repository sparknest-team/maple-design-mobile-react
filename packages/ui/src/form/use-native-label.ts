"use client";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { useRef, useState, type RefObject, type ReactNode } from "react";
import { interactiveAriaRoles, resolveConcreteAriaRole } from "../utils/aria-role";

const editorMarker = '[data-form-editor-id],[data-form-composite]'
const nativeControls = 'input:not([type=hidden i]),textarea,select,button,a[href],fieldset,[contenteditable]:not([contenteditable=false i]),[tabindex]:not([tabindex="-1"])'

function isEditor(node: Element) {
  return node.matches('textarea,select') || (
    node.tagName === 'INPUT' && !/^(hidden|button|submit|reset|image|file|checkbox|radio)$/.test((node as HTMLInputElement).type)
  )
}

const boundary = 'form,.mp-form-item:not(.mp-form-item--no-style)'
const controlsSelector = [nativeControls, editorMarker, boundary].join(',')
const hidden = '[hidden],[inert],[aria-hidden=true]'
const candidates = [controlsSelector, hidden, '[style],[role]'].join(',')

export function useNativeLabel(content: RefObject<HTMLDivElement | null>, labelId: string | undefined, children: ReactNode, registered: readonly string[]) {
  const scan = useRef<() => void>(undefined)
  const [association, setAssociation] = useState<{ target?: string; group: boolean }>({group:false})
  useLayoutEffect(() => {
    const element = content.current
    if (!element || !labelId) return
    const generated = labelId + '-control'
    let assigned: Element | undefined
    const release = () => {
      if (assigned?.id === generated) assigned.removeAttribute('id')
      assigned = undefined
    }
    const update = () => {
      // In document order, descendants of a widget belong to that widget.
      // Structural roles such as region and heading leave their contents visible.
      let owner: Element | undefined
      const controls = Array.from(element.querySelectorAll(candidates)).filter(node => {
        if (owner?.contains(node)) return false
        if (node.matches(hidden) || (node as HTMLElement).style?.display === 'none' || node.matches(boundary)) {
          owner = node
          return false
        }
        if (!node.matches(controlsSelector)) {
          const role = resolveConcreteAriaRole(node.getAttribute('role'))
          if (role !== 'group' && role !== 'form' && role !== 'toolbar' && !interactiveAriaRoles.has(role ?? '')) return false
        }
        owner = node
        return !node.classList.contains('mp-field-decorator__clear-btn') && !node.hasAttribute('data-field-open-trigger')
      })
      const node = controls.length === 1 ? controls[0] : undefined
      const field = node && isEditor(node) ? node : undefined
      if (assigned && (assigned !== field || assigned.id !== generated)) release()
      const group = controls.length > 1 && controls.some(control => isEditor(control) || control.matches(editorMarker + ',input[type=radio i],input[type=checkbox i]'))
      let target = node?.getAttribute('data-form-editor-id') || undefined
      if (field) {
        const root = field.getRootNode() as Document | ShadowRoot
        const findId = (id: string) => typeof root.getElementById === 'function'
          ? root.getElementById(id)
          : Array.from(root.querySelectorAll('[id]')).find(item => item.id === id)
        if (!field.hasAttribute('id') && !findId(generated)) {
          assigned = field
          field.id = generated
        }
        if (field.id && findId(field.id) === field) target = field.id
      }
      setAssociation(previous => previous.target === target && previous.group === group ? previous : {target, group})
    }
    scan.current = update
    update()
    const Observer = element.ownerDocument.defaultView?.MutationObserver
    const observer = Observer && new Observer(update)
    observer?.observe(element, { childList: true, subtree: true, attributes: true,
      attributeFilter: ['id', 'type', 'role', 'tabindex', 'href', 'style', 'hidden', 'inert', 'aria-hidden', 'contenteditable', 'data-form-editor-id', 'data-form-composite', 'data-field-open-trigger'] })
    return () => { scan.current = undefined; observer?.disconnect(); release() }
  }, [content, labelId])
  useLayoutEffect(() => { scan.current?.() }, [children, registered])
  return labelId ? association : {group:false, target:undefined}
}
