import { useLayoutEffect } from "../_utils/use-layout-effect";
import {
  createContext,
  useContext,
  useMemo,
  useRef,
  type RefObject,
} from "react";
import { watchCardOwner } from "../card/owner";
import { cycleCardTab } from "../card/tab-scope";
import { canRestoreFocus, resolveFocusedElement } from "./focusable";

const focusOrigins = new WeakMap<HTMLElement, HTMLElement[]>();
interface FocusSession { origins?: HTMLElement[] }
type ScrollBranch = RefObject<HTMLElement | null>;
export const ModalScrollBranches = createContext<Set<ScrollBranch> | null>(
  null,
);

export function useModalScrollBranch(branch: ScrollBranch) {
  const branches = useContext(ModalScrollBranches);
  useLayoutEffect(() => {
    branches?.add(branch);
    return () => {
      branches?.delete(branch);
    };
  }, [branch, branches]);
}

interface ModalFocusOptions {
  open: boolean;
  lockScroll: boolean;
  isTop: (event?: Event) => boolean;
  isTopForScroll: (event: Event) => boolean;
}
export function useModalFocus(
  root: HTMLElement | null,
  mounted: boolean,
  options: ModalFocusOptions,
  afterEnter?: RefObject<(() => void) | null>,
) {
  const scrollBranches = useMemo(() => new Set<ScrollBranch>(), []);
  const latest = useRef(options);
  const session = useRef<FocusSession | null>(null);
  useLayoutEffect(() => {
    latest.current = options;
  });
  useLayoutEffect(() => {
    if (!mounted) return;
    session.current = {};
    return () => { session.current = null; };
  }, [mounted]);
  useLayoutEffect(() => {
    const current = session.current;
    if (!root || !mounted || !current) return;
    let onMove: (() => void) | undefined;
    return watchCardOwner(root, owner => bindModalFocus(root, owner, scrollBranches, () => latest.current, afterEnter,
      current, () => session.current === current, move => { onMove = move; }), () => onMove?.());
  }, [root, mounted, scrollBranches, afterEnter]);
  return scrollBranches;
}

function bindModalFocus(
  element: HTMLElement,
  owner: Document,
  scrollBranches: Set<ScrollBranch>,
  options: () => ModalFocusOptions,
  afterEnter: RefObject<(() => void) | null> | undefined,
  session: FocusSession,
  stillOpen: () => boolean,
  registerMove: (handle: () => void) => void,
) {
  let live = true;
  let touch: { x: number; y: number } | undefined;
  // A modal may live in an iframe while its opener lives in a same-origin
  // ancestor. Follow only accessible DOM focus chains, never global realm types.
  function readFocusChain() {
    let doc: Document = owner;
    let focused = doc?.activeElement as HTMLElement | null;
    let owned = true;
    try {
      while (doc) {
        const frame = doc.defaultView?.frameElement;
        if (!frame) {
          break;
        }
        doc = frame.ownerDocument;
        if (doc.activeElement !== frame) {
          focused = doc.activeElement as HTMLElement | null;
          if (focused !== doc.body) {
            owned = false;
          }
        }
      }
    } catch {
      /* Stop at the accessible document boundary. */
    }
    return { focused: resolveFocusedElement(focused) as HTMLElement | null, owned };
  }

  let claimOpener = !session.origins;
  if (!session.origins) {
    const { focused } = readFocusChain();
    const origins = focused && typeof focused.focus === "function" ? [focused] : [];
    for (let node = focused; node; node = node.parentElement) {
      const inherited = focusOrigins.get(node);
      if (inherited) {
        origins.push(...inherited);
        break;
      }
    }
    session.origins = origins;
  }
  const origins = session.origins;
  focusOrigins.set(element, origins);
  function focusIfUnclaimed() {
    if (!live || element.ownerDocument !== owner || !options().open || !options().isTop()) return;
    const current = readFocusChain().focused;
    if (!current || current === current.ownerDocument.body || current === current.ownerDocument.documentElement ||
        (claimOpener && origins.includes(current))) {
      if (!element.contains((element.getRootNode() as Document | ShadowRoot).activeElement)) {
        element.focus({ preventScroll: true });
      }
    }
  }
  if (afterEnter) afterEnter.current = focusIfUnclaimed;
  registerMove(() => { claimOpener = false; queueMicrotask(focusIfUnclaimed); });
  queueMicrotask(focusIfUnclaimed);
  function trap(event: KeyboardEvent) {
    if (
      element.ownerDocument !== owner || event.key !== "Tab" ||
      event.defaultPrevented ||
      !options().open ||
      !options().isTop(event)
    ) {
      return;
    }
    cycleCardTab(event, [element]);
  }
  function start(event: TouchEvent) {
    touch =
      event.touches.length === 1
        ? { x: event.touches[0].clientX, y: event.touches[0].clientY }
        : undefined;
  }
  function move(event: TouchEvent) {
    if (
      element.ownerDocument !== owner || !touch ||
      event.touches.length !== 1 ||
      !options().open ||
      !options().lockScroll ||
      !options().isTopForScroll(event)
    ) {
      return;
    }
    const point = event.touches[0],
      dx = touch.x - point.clientX,
      dy = touch.y - point.clientY;
    touch = { x: point.clientX, y: point.clientY };
    if (!dx && !dy) {
      return;
    }
    const path = event.composedPath();
    const modal = element;
    // Teleported child popups keep their logical modal owner. Stop at their
    // own root so a touch at the list boundary cannot scroll the background.
    const target =
      modal &&
      (path.includes(modal)
        ? modal
        : [...scrollBranches]
            .map((branch) => branch.current)
            .find((branch) => branch && path.includes(branch)));
    const horizontal = Math.abs(dx) > Math.abs(dy),
      delta = horizontal ? dx : dy;
    for (const entry of target ? path.slice(0, path.indexOf(target) + 1) : []) {
      const node = entry as HTMLElement;
      if (node.nodeType !== 1) {
        continue;
      }
      const style = node.ownerDocument.defaultView?.getComputedStyle(node);
      const overflow = horizontal ? style?.overflowX : style?.overflowY;
      const offset = horizontal ? node.scrollLeft : node.scrollTop;
      const maximum = horizontal
        ? node.scrollWidth - node.clientWidth
        : node.scrollHeight - node.clientHeight;
      if (
        /(auto|scroll)/.test(overflow ?? "") &&
        maximum > 0 &&
        (delta < 0 ? offset > 0 : offset < maximum - 1)
      ) {
        return;
      }
    }
    if (event.cancelable) {
      event.preventDefault();
    }
  }

  owner.addEventListener("keydown", trap, true);
  owner.addEventListener("touchstart", start, { passive: true, capture: true });
  owner.addEventListener("touchmove", move, { passive: false, capture: true });
  return (closing: boolean) => {
    live = false;
    if (afterEnter?.current === focusIfUnclaimed) afterEnter.current = null;
    owner.removeEventListener("keydown", trap, true);
    owner.removeEventListener("touchstart", start, true);
    owner.removeEventListener("touchmove", move, true);
    focusOrigins.delete(element);
    if (!closing || stillOpen()) return;
    const focusRoot = element.getRootNode() as Document | ShadowRoot;
    const currentFocus = () => focusRoot.activeElement ?? owner.activeElement;
    const current = currentFocus();
    if (
      (!current || current === owner.body || element.contains(current)) &&
      readFocusChain().owned
    ) {
      const origin = origins.find(canRestoreFocus);
      origin?.focus({ preventScroll: true });
      // React can restore the pre-commit selection after layout-effect cleanup.
      // Retry only if the just-closed panel still owns focus after that commit.
      if (origin) queueMicrotask(() => {
        if (!focusOrigins.has(element) && element.contains(currentFocus()) &&
            readFocusChain().owned && canRestoreFocus(origin)) origin.focus({ preventScroll: true });
      });
    }
  };
}
