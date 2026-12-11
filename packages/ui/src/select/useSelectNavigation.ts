import { revealOption } from "./reveal-option";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { useRef, useState, type KeyboardEvent } from "react";
import { optionId } from "./OptionList";
import { optionDecoration, type OptionEntry, type OptionInfo } from "./options";

interface NavigationOptions {
  entries: OptionEntry[];
  open: boolean;
  selectedKey?: string;
  virtual?:boolean;
  defaultActiveFirstOption?: boolean;
  loading?: boolean;
  disabled?: boolean;
  enterToOpen?: boolean;
  reopenOnArrow?: boolean;
  listId: string;
  viewport: HTMLElement | null;
  onOpenChange(open: boolean): void;
  onChoose(option: OptionInfo, event: Event): void;
}

function enabledOptions(entries: OptionEntry[]) {
  const options = new Map<string, OptionInfo>();
  function visit(items: OptionEntry[]) {
    for (const item of items) {
      if ("options" in item) visit(item.options);
      else if (!options.has(item.key)) options.set(item.key, item);
    }
  }
  visit(entries);
  return [...options.values()].sort((left, right) => {
    const leftIndex = left.raw[optionDecoration]?.index;
    const rightIndex = right.raw[optionDecoration]?.index;
    if (typeof leftIndex === "number" && typeof rightIndex === "number") return leftIndex - rightIndex;
    return 0;
  }).filter(item => !item.disabled);
}

export function useSelectNavigation({entries, open, virtual, selectedKey, defaultActiveFirstOption = true,
  loading, disabled, enterToOpen = true, reopenOnArrow = false, listId, viewport, onOpenChange, onChoose}: NavigationOptions) {
  const enabled = enabledOptions(entries);
  const enabledKeys = enabled.map(item => item.key);
  const initial = () => {
    const selected = enabled.find(item => item.key === selectedKey);
    return { open, active: open ? selected?.key ?? (defaultActiveFirstOption ? enabled[0]?.key : undefined) : undefined,
      waitingFor: open && !selected ? selectedKey : undefined, scroll: true, enabledKeys };
  };
  const [navigation, setNavigation] = useState(initial);
  let state = navigation;
  if (state.open !== open) state = initial();
  else if (open) {
    if (state.enabledKeys.length !== enabledKeys.length || enabledKeys.some((key, index) => key !== state.enabledKeys[index])) {
      const active = state.active && enabledKeys.includes(state.active) ? state.active : undefined;
      // Reveal a replacement target even when the previous list was manually scrolled.
      state = active ? {...state, enabledKeys} : {...state, enabledKeys, active:enabledKeys[0], scroll:true};
    }
    if (state.waitingFor && state.waitingFor !== selectedKey) state = {...state, waitingFor:undefined};
    if (state.waitingFor && enabled.some(item => item.key === state.waitingFor))
      state = {...state, active:state.waitingFor, waitingFor:undefined, scroll:true};
  }
  if (state !== navigation) setNavigation(state);
  const activeKey = state.active;
  const requestedActive = useRef(activeKey);
  useLayoutEffect(() => { requestedActive.current = activeKey; });
  const activeId = activeKey ? optionId(listId,activeKey) : undefined;
  const [mountedId,setMountedId] = useState<string>();
  // Option updates can move a highlighted row without changing its id.
  // Virtual groups can also mount their highlighted row after the initial scroll.
  useLayoutEffect(() => {
    if (!open || !viewport?.isConnected || !state.scroll || !activeId) return;
    const root = viewport.getRootNode() as Document | ShadowRoot;
    const row = root.getElementById(activeId);
    const scroller = virtual ? row?.closest<HTMLElement>(".mp-virtual-list") : viewport;
    if (!row || !viewport.contains(row) || !scroller) return;
    revealOption(scroller, row);
  }, [open, viewport, virtual, entries, activeId, mountedId, state.scroll]);
  useLayoutEffect(() => {
    if (!virtual || !viewport?.isConnected || !activeId || !open) return;
    const root = viewport.getRootNode() as Document | ShadowRoot;
    const sync = () => setMountedId(viewport.contains(root.getElementById(activeId)) ? activeId : undefined);
    sync();
    const Observer = viewport.ownerDocument.defaultView?.MutationObserver;
    const observer = Observer && new Observer(sync);
    observer?.observe(viewport,{childList:true,subtree:true,attributes:true,attributeFilter:["id"]});
    return () => observer?.disconnect();
  },[virtual,viewport,activeId,open]);
  function interact(key?: string, scroll = false) {
    requestedActive.current = key;
    setNavigation({open, active:key, waitingFor:undefined, scroll, enabledKeys});
  }
  function keyDown(event: KeyboardEvent<HTMLElement>) {
    if (disabled || event.defaultPrevented || event.nativeEvent.isComposing || event.keyCode === 229) return;
    switch (event.key) {
      case "Enter": {
        if (loading) return;
        if (!open && enterToOpen) { event.preventDefault(); onOpenChange(true); }
        else if (open) {
          const key = requestedActive.current;
          const option = enabled.find(item => item.key === key);
          interact(key);
          if (option) { event.preventDefault(); onChoose(option,event.nativeEvent); }
        }
        break;
      }
      case "Escape":
        if (open) { event.preventDefault(); onOpenChange(false); }
        break;
      case "ArrowUp":
      case "ArrowDown": {
        if (!open) {
          if (!reopenOnArrow) break;
          event.preventDefault();
          onOpenChange(true);
          const first = event.key === "ArrowDown" ? enabled[0] : enabled.at(-1);
          requestedActive.current = first?.key;
          setNavigation({open:true, active:first?.key, waitingFor:undefined, scroll:true, enabledKeys});
          break;
        }
        event.preventDefault();
        const index = enabled.findIndex(item => item.key === requestedActive.current);
        const step = event.key === "ArrowDown" ? 1 : -1;
        const next = index < 0 ? (step > 0 ? 0 : enabled.length - 1) : (index + step + enabled.length) % enabled.length;
        interact(enabled[next]?.key,true);
        break;
      }
    }
  }
  return { activeKey, readActiveKey: () => requestedActive.current, activeId:virtual && activeId !== mountedId ? undefined : activeId, scrollActive:state.scroll, keyDown, setActive:interact, cancelInitialScroll:() => interact(requestedActive.current) };
}
