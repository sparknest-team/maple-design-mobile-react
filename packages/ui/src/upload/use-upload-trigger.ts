import { useLayoutEffect } from "../_utils/use-layout-effect";
import {useRef,useState} from "react";
import {isEditable} from "../utils/is-editable";
import {isInteractiveAriaRole} from "../utils/aria-role";

const interactive='button,input:not([type="hidden"]),textarea,select,a[href],summary';

export function useUploadTrigger(initialInteractive=false) {
  const [root,setRoot]=useState<HTMLElement|null>(null);
  const [hasInteractive,setInteractive]=useState(initialInteractive);
  const consumed=useRef(new WeakSet<Event>());
  const current=useRef<Event|undefined>(undefined);
  const epoch=useRef(0);
  const timer=useRef<ReturnType<typeof setTimeout>|undefined>(undefined);
  useLayoutEffect(()=>()=>{epoch.current++;current.current=undefined;clearTimeout(timer.current);},[]);
  useLayoutEffect(()=>{
    if(!root)return;
    let active=true;
    let observer:MutationObserver|undefined;
    let releaseEnvironment:(()=>void)|undefined;
    function disconnect(){observer?.disconnect();releaseEnvironment?.();}
    function connect(){
      if(!root || !active)return;
      disconnect();
    const update = () => {
      if (!active) {
        return
      }
      setInteractive( Array.from(
        root.querySelectorAll<HTMLElement>(`${interactive},[contenteditable],[tabindex],[role]`),
      ).some((node) => {
        if (node.tagName === 'INPUT' && (node as HTMLInputElement).type === 'hidden') {
          return false
        }
        if (
          !node.matches(interactive) &&
          !isEditable(node) &&
          node.tabIndex < 0 &&
          !isInteractiveAriaRole(node.getAttribute('role'))
        ) {
          return false
        }
        const view = root.ownerDocument.defaultView
        const visibility = view?.getComputedStyle(node).visibility
        if (visibility === 'hidden' || visibility === 'collapse') {
          return false
        }
        let ancestor: Element | null = node
        while (ancestor && ancestor !== root) {
          if (ancestor.hasAttribute('hidden') || ancestor.hasAttribute('inert')) {
            return false
          }
          if (view?.getComputedStyle(ancestor).display === 'none') {
            return false
          }
          ancestor = ancestor.parentElement
        }
        return true
      }))
    }
    update()
    const view = root.ownerDocument.defaultView
    if (view) {
      const preferences = [
        '(prefers-reduced-motion: reduce)',
        '(prefers-color-scheme: dark)',
        '(forced-colors: active)',
      ].map((query) => view.matchMedia?.(query))
      for (const preference of preferences) {
        preference?.addEventListener?.('change', update)
      }
      view.addEventListener('resize', update)
      releaseEnvironment = () => {
        for (const preference of preferences) {
          preference?.removeEventListener?.('change', update)
        }
        view.removeEventListener('resize', update)
      }
    }
    const Observer = view?.MutationObserver
    if (Observer) {
      const path: Node[] = [root]
      let ancestor: Node | null = root.parentNode
      while (ancestor) {
        path.push(ancestor)
        ancestor = ancestor.parentNode ?? (ancestor.nodeType===11 && "host" in ancestor ? (ancestor as ShadowRoot).host : null)
      }
      const waitingForConnection = !root.isConnected
      observer = new Observer((records) => {
        if (waitingForConnection && root.isConnected) {
          connect()
          return
        }
        const moved = records.some(
          (record) =>
            record.type === 'childList' &&
            Array.from(record.removedNodes).some((removed) =>
              path.some((node) => removed === node || removed.contains(node)),
            ),
        )
        if (moved) {
          connect()
          return
        }
        if (records.some((record) => record.type === 'attributes' || root.contains(record.target))) {
          update()
        }
      })
      observer.observe(root, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['role', 'tabindex', 'href', 'type', 'contenteditable', 'hidden', 'inert', 'class', 'style'],
      })
      // While detached the next parent is unknown. Stop watching document-wide on reconnection.
      if (waitingForConnection) {
        observer.observe(root.ownerDocument, { childList: true, subtree: true })
      }
      // Follow inherited visibility and rebind if an observed ancestor moves.
      for (const node of path.slice(1)) {
        if (node.nodeType === 1) {
          observer.observe(node, { childList: true, attributes: true, attributeFilter: ['class', 'style'] })
        } else {
          observer.observe(node, { childList: true })
        }
      }
    }
  }
    connect();
    return ()=>{active=false;disconnect();};
  },[root]);
  function capture(event:Event) {
    current.current=event;
    clearTimeout(timer.current);
    timer.current=setTimeout(()=>{if(current.current===event)current.current=undefined;});
  }
  function once(operation:()=>Promise<void>,event=current.current) {
    const lifetime=epoch.current;
    return async()=>{
      if(lifetime!==epoch.current || (event && consumed.current.has(event)))return;
      if(event)consumed.current.add(event);
      await operation();
    };
  }
  return {setRoot,hasInteractive,capture,once,isClaimed:(event:Event)=>consumed.current.has(event)};
}
