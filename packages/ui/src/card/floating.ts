import { useLayoutEffect } from "../_utils/use-layout-effect";
import { createContext, useContext, useMemo, useState, useRef, type RefObject } from "react";
import { acquireScrollLock } from "../overlay/scroll-lock";
import { allocateZIndex } from "../context/z-index";
import { watchCardOwner } from "./owner";
import { createCardLayerGroup } from "./native-layer-group";
import { setCardBackgroundIsolation } from "./background-isolation";
import { layoutHeight, returnGeometry } from "./floating-geometry";
import { canRestoreFocus } from "../utils/focusable";

export interface Surface {
  node: HTMLElement;
  ancestors: readonly symbol[];
  positioned: boolean;
  waitingForRipple?: boolean;
  receivesInput?:()=>boolean;
  createGroup?: typeof createCardLayerGroup;
  zIndex: number;
}
export const CardAncestors = createContext<readonly symbol[]>([]);
interface Registry {
  entries: Map<symbol, Surface>;
  sync: ReturnType<typeof createCardLayerGroup>;
}
const documents = new WeakMap<Document, Registry>();

function getRegistry(doc:Document) {
  let registry=documents.get(doc);
  if(!registry){registry={entries:new Map(),sync:createCardLayerGroup(doc)};documents.set(doc,registry)}
  return registry;
}
export function registerVisualSurface(doc:Document,id:symbol,surface:Surface){
  const registry=getRegistry(doc);
  registry.entries.set(id,surface);registry.sync(registry.entries);
  return ()=>{registry.entries.delete(id);registry.sync(registry.entries);if(!registry.entries.size)documents.delete(doc)};
}
export function updateVisualSurfaceLevel(doc: Document, id: symbol, level: number) {
  const registry = documents.get(doc);
  const entry = registry?.entries.get(id);
  if (registry && entry && entry.zIndex !== level) {
    entry.zIndex = level;
    registry.sync(registry.entries);
  }
}
export function isTopVisualSurface(doc:Document,id:symbol){
 const registry=documents.get(doc);
 return !registry||isTop(registry.entries,id);
}

function isTop(entries: Map<symbol, Surface>, key: symbol) {
  const live=[...entries].filter(([,entry])=>entry.receivesInput?.()!==false);
  const leaves = live.filter(([id]) => !live.some(([,surface]) => surface.ancestors.includes(id)));
  return leaves.sort((a,b)=>a[1].zIndex-b[1].zIndex).at(-1)?.[0] === key;
}
function focusedElement(panel: HTMLElement) {
  const root = panel.getRootNode() as Document | ShadowRoot;
  let active = root.activeElement ?? panel.ownerDocument.activeElement;
  while (active?.shadowRoot?.activeElement) active = active.shadowRoot.activeElement;
  return active as HTMLElement | null;
}
function frame(rect: DOMRect): Keyframe {
  return {left:rect.left + "px", top:rect.top + "px", width:rect.width + "px", height:rect.height + "px"};
}
function animateCard(panel: HTMLElement, frames: Keyframe[], duration: number) {
  if (duration <= 0 || typeof panel.animate !== "function") return null;
  const preference = panel.ownerDocument.defaultView?.matchMedia?.("(prefers-reduced-motion: reduce)");
  if (preference?.matches) return null;
  const animation = panel.animate(frames, {duration, easing:"ease"});
  if (preference) {
    const stop = () => { if (preference.matches) animation.cancel(); };
    preference.addEventListener("change", stop);
    const release = () => preference.removeEventListener("change", stop);
    animation.finished.then(release, release);
  }
  return animation;
}
export function useFloatingCard(panelRef: RefObject<HTMLDivElement | null>, holderRef: RefObject<HTMLDivElement | null>,
  contentRef: RefObject<HTMLDivElement | null>, open: boolean, duration: number, requestClose: () => void, delayedOpener: RefObject<HTMLElement | null>, requested: boolean) {
  const ancestors = useContext(CardAncestors);
  const [id] = useState(() => Symbol("card"));
  const ancestry = useMemo(() => [...ancestors, id], [ancestors,id]);
  const returnFocus = useRef<HTMLElement | null>(null);
  const durationRef = useRef(duration);
  const returnFrames = useRef<Keyframe[] | null>(null);
  useLayoutEffect(() => { durationRef.current = duration; }, [duration]);
  const closingAnimation = useRef<Animation | null>(null);
  useLayoutEffect(() => () => { closingAnimation.current?.cancel(); }, []);
  const callback = useRef(requestClose);
  useLayoutEffect(() => {callback.current = requestClose;});
  useLayoutEffect(() => {
    const panel = panelRef.current, holder = holderRef.current, content = contentRef.current;
    // React may restore focus to a menu trigger during the closing DOM commit.
    const opener = returnFocus.current;
    returnFocus.current = null;
    if (!open && panel && opener && panel.contains(focusedElement(panel)) && canRestoreFocus(opener)) {
      opener.focus({preventScroll:true});
    }
    const frames = returnFrames.current;
    returnFrames.current = null;
    if (!open && frames && panel?.isConnected && !panel.closest("[inert]")) {
      closingAnimation.current = animateCard(panel, frames, durationRef.current);
    }
    if (!panel || !holder || !requested) return;
    const owner = watchCardOwner(panel, doc => {
      const view = doc.defaultView;
      if (!view) return () => {};
      const registry=getRegistry(doc);
      const key = id;
      const onKey = (event: KeyboardEvent) => {
        if (event.key !== "Escape" || event.defaultPrevented || event.isComposing || event.keyCode === 229) return;
        if (!panel.isConnected || panel.ownerDocument !== doc || !isTop(registry.entries,key)) return;
        const path = event.composedPath();
        if (!open && !path.includes(panel)) return;
        const dialogHandlesEscape = path.some(target => {
          const dialog = target as HTMLDialogElement;
          if (dialog.localName !== "dialog" || !dialog.open) return false;
          if (dialog.closedBy === "any" || dialog.closedBy === "closerequest") return true;
          return !dialog.ownerDocument.defaultView?.CSS?.supports("selector(:modal)") || dialog.matches(":modal");
        });
        if (dialogHandlesEscape) return;
        if (view.CSS?.supports("selector(:popover-open)") && path.some(target => {
          const root = target as Document | ShadowRoot;
          if (root.nodeType !== 9 && root.nodeType !== 11) return false;
          return [...root.querySelectorAll<HTMLElement>(":popover-open")].some(node => node.popover === "auto" || node.popover === "hint");
        })) return;
        event.preventDefault();
        event.stopPropagation();
        callback.current();
      };
      doc.addEventListener("keydown",onKey);
      if (!open) {
        const release = registerVisualSurface(doc, id, {node:panel, ancestors, positioned:false, waitingForRipple:true, zIndex:allocateZIndex()});
        return () => { doc.removeEventListener("keydown", onKey); release(); };
      }
      const unlock=acquireScrollLock(doc.body,{reserveScrollBar:true});
      const start = closingAnimation.current?.playState === "running" ? frame(panel.getBoundingClientRect()) : null;
      closingAnimation.current?.cancel();
      closingAnimation.current = null;
      const active = focusedElement(panel);
      const previous = delayedOpener.current?.ownerDocument === doc ? delayedOpener.current : active;
      const contentHeight = content?.style.height;
      if (content) content.style.height = "0px";
      const rect = panel.getBoundingClientRect();
      holder.style.height = layoutHeight(panel,rect.height) + "px";
      if (content) content.style.height = contentHeight ?? "";
      const zIndex = allocateZIndex(Math.max(-Infinity,...Array.from(registry.entries.values(), item => item.zIndex)));
      registry.entries.set(key, {node:panel, ancestors, positioned:false, createGroup:createCardLayerGroup, zIndex});
      Object.assign(panel.style,{position:"fixed",top:"0px",left:"0px",width:"100vw",height:"100vh",overflow:"auto",zIndex:String(zIndex)});
      registry.sync(registry.entries);
      if (isTop(registry.entries,key) && previous === active && !panel.contains(active)) panel.focus({preventScroll:true});
      setCardBackgroundIsolation(panel,true);
      const opening = animateCard(panel, [start ?? frame(rect), frame(panel.getBoundingClientRect())], durationRef.current);
      return (closing: boolean) => {
        doc.removeEventListener("keydown",onKey);
        const wasTop = isTop(registry.entries,key);
        const from = closing && typeof panel.animate === "function" && panel.isConnected && panel.ownerDocument === doc
          ? frame(panel.getBoundingClientRect()) : null;
        opening?.cancel();
        if (from) {
          const end = returnGeometry(holder,panel,content).rect;
          returnFrames.current = [{...from,position:"fixed"},{...frame(end),position:"fixed"}];
        }
        setCardBackgroundIsolation(panel,false);
        unlock();
        registry.entries.delete(key);
        registry.sync(registry.entries);
        if (!registry.entries.size) {
          documents.delete(doc);
        }
        Object.assign(panel.style,{position:"",width:"100%",height:"100%",left:"",top:"",overflow:"hidden",zIndex:""});
        holder.style.height = "auto";
        if (closing && wasTop && previous?.ownerDocument === doc && canRestoreFocus(previous)) {
          returnFocus.current = previous;
          previous.focus({preventScroll:true});
        }
      };
    });
    // A key can arrive in the new document before the observer sees the move.
    // Refresh during capture so the document's bubble handler can honor cancellation.
    const refreshOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") owner.refresh();
    };
    panel.addEventListener("keydown", refreshOnEscape, true);
    return () => {
      panel.removeEventListener("keydown", refreshOnEscape, true);
      owner();
    };
  }, [id, ancestors, panelRef, holderRef, contentRef, open, delayedOpener, requested]);
  return ancestry;
}
