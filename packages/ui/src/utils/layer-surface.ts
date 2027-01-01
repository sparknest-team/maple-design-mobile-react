"use client";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import {
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { usePopupZIndex } from "../context/z-index";
import { useThemeScope } from "../theme-provider/ThemeProvider";
import {
  PopupParent,
  notifyPopupLevels,
  registerScope,
  ownsEscape,
  ownsModalScroll,
} from "../trigger/popup-scope";
import { placePopupHost } from "../trigger/popup-host";
import {
  CardAncestors,
  registerVisualSurface,
  isTopVisualSurface,
} from "../card/floating";
import { watchCardOwner } from "../card/owner";
import { acquireScrollLock, resolveScrollLockTarget } from "../overlay/scroll-lock";
import { useOverlayPhase } from "../overlay/phase";

const noSubscription = () => () => {},
  server = () => true,
  client = () => false;
export function useLayerSurface(
  shown: boolean,
  lockScroll: boolean,
  popupContainer: string | HTMLElement | false | undefined,
  zIndex: number | undefined,
  animationName: string,
  events: Parameters<typeof useOverlayPhase>[2],
  modal = false,
  activeClosing = false,
) {
  const [anchor, setAnchor] = useState<HTMLSpanElement | null>(null),
    [host, setHost] = useState<HTMLDivElement | null>(null),
    [node, setNode] = useState<HTMLDivElement | null>(null);
  const [owner, setOwner] = useState<Document | null>(null);
  const theme = useThemeScope(),
    parent = useContext(PopupParent),
    parentScope = parent?.scope ?? null;
  const layer = usePopupZIndex(shown, 3),
    level = zIndex ?? layer;
  const { phase, ever } = useOverlayPhase(shown, animationName ? node : null, events, animationName);

  const hydrating = useSyncExternalStore(noSubscription, client, server);
  const portal = useRef<HTMLDivElement | null>(null);

  const ancestors = useContext(CardAncestors);
  const [id] = useState(() => Symbol("layer"));
  const ancestry = useMemo(() => [...ancestors, id], [ancestors, id]);
  const interactive = useRef(shown);
  useLayoutEffect(() => {
    interactive.current = shown;
  });
  const visible = shown || phase === "closing" || activeClosing;
  useLayoutEffect(() => {
    if (!visible || !node || !owner) return;
    return registerVisualSurface(owner, id, {
      node,
      ancestors,
      positioned: false,
      zIndex: level,
      receivesInput: () => interactive.current,
    });
  }, [visible, node, owner, id, ancestors, level]);
  const levelRef = useRef(level);
  useLayoutEffect(() => {
    levelRef.current = level;
    if (owner && shown) notifyPopupLevels(owner);
  }, [owner, shown, level]);
  const scope = useMemo(
    () => ({
      parent: parentScope,
      anchor,
      modal,
      elements: () => [node],
      level: () => levelRef.current,
    }),
    [parentScope, anchor, node, modal],
  );
  const value = useMemo(() => ({ scope, open: shown }), [scope, shown]);
  useLayoutEffect(() => {
    if (!anchor) return;
    const next = anchor.ownerDocument.createElement("div");
    next.style.display = "contents";
    portal.current = next;
    return () => {
      next.remove();
      portal.current = null;
    };
  }, [anchor]);
  useLayoutEffect(() => {
    const element = portal.current;
    if (!anchor || !element) return;
    return watchCardOwner(anchor, (doc) => {
      let target: Element | DocumentFragment | null;
      if (popupContainer === false)
        target = anchor.parentNode as Element | DocumentFragment | null;
      else if (typeof popupContainer === "string") {
        try {
          target = doc.querySelector(popupContainer) ?? doc.body;
        } catch {
          target = doc.body;
        }
      } else target = popupContainer ?? doc.body;
      if (target) {
        placePopupHost(
          element,
          target,
          popupContainer === false ? anchor.nextSibling : undefined,
          shown,
        );
        setHost(element);
      }
      return () => {};
    });
  }, [anchor, popupContainer, shown]);
  useLayoutEffect(() => {
    if (!node) return;
    return watchCardOwner(node, (doc) => {
      setOwner(doc);
      return () => setOwner(null);
    });
  }, [node]);
  const locked = lockScroll && visible;
  useLayoutEffect(() => {
    if (!node || !owner || !locked) return;
    const target = resolveScrollLockTarget(popupContainer === false ? owner.body : host?.parentElement);
    if (target) return acquireScrollLock(target, { reserveScrollBar: true });
  }, [host, node, owner, popupContainer, locked]);
  useLayoutEffect(() => {
    if (shown && owner && node) return registerScope(owner, scope);
  }, [shown, owner, node, scope]);
  const isTop = useCallback(
    (event?: Event) =>
      !!owner &&
      shown &&
      isTopVisualSurface(owner, id) &&
      ownsEscape(owner, scope, event),
    [owner, shown, id, scope],
  );
  const isTopModal = () => !!owner && shown && ownsModalScroll(owner, scope);
  return {
    anchor,
    setAnchor,
    host,
    node,
    setNode,
    owner,
    theme,
    level,
    phase,
    ever,
    hydrating,
    ancestry,
    value,
    isTop,
    isTopModal,
  };
}
