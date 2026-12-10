"use client";

import { useContext, useMemo, useState, type CSSProperties } from "react";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { CardAncestors } from "../card/floating";
import { PopupParent } from "../trigger/popup-scope";

export interface NavMenuPanelHost {
  node: HTMLDivElement;
  popup: React.ContextType<typeof PopupParent>;
  ancestry: React.ContextType<typeof CardAncestors>;
}

interface NavMenuSurfaceSnapshot {
  outlet: NavMenuPanelHost | null;
  bounds: CSSProperties;
  level: number;
}

const initialBounds: CSSProperties = { top: "var(--mp-nav-menu-height)" };
const initialSurface: NavMenuSurfaceSnapshot = { outlet: null, bounds: initialBounds, level: 2000 };

export function getInitialNavMenuSurface() {
  return initialSurface;
}

export function createNavMenuSurfaceStore() {
  let snapshot = initialSurface;
  const listeners = new Set<() => void>();
  return {
    getSnapshot: () => snapshot,
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => { listeners.delete(listener); };
    },
    publish(next: NavMenuSurfaceSnapshot) {
      if (snapshot.outlet === next.outlet && snapshot.bounds === next.bounds && snapshot.level === next.level) return;
      snapshot = next;
      listeners.forEach(listener => listener());
    },
  };
}

export function NavMenuPanelOutlet({ attach }: { attach: (host: NavMenuPanelHost) => void }) {
  const popup = useContext(PopupParent);
  const ancestry = useContext(CardAncestors);
  const [node, setNode] = useState<HTMLDivElement | null>(null);
  useLayoutEffect(() => {
    if (node) attach({ node, popup, ancestry });
  }, [attach, node, popup, ancestry]);
  return <div className="mp-nav-menu__panels" ref={setNode}/>;
}

interface Bounds {
  top: number;
  left: number;
  width: number;
  height: number;
}

export function useNavMenuBounds(anchor: HTMLElement | null, open: boolean, revision: number): CSSProperties {
  const [bounds, setBounds] = useState<Bounds>();
  useLayoutEffect(() => {
    const view = anchor?.ownerDocument.defaultView;
    if (!anchor || !view || !open) return;
    const viewport = view.visualViewport;
    const resize = () => {
      const viewportTop = viewport?.offsetTop ?? 0;
      const bottom = viewportTop + (viewport?.height ?? view.innerHeight);
      const top = Math.min(bottom, Math.max(viewportTop, anchor.getBoundingClientRect().bottom));
      const next = {
        top,
        left: viewport?.offsetLeft ?? 0,
        width: viewport?.width ?? view.innerWidth,
        height: bottom - top,
      };
      setBounds(current => current && current.top === next.top && current.left === next.left &&
        current.width === next.width && current.height === next.height ? current : next);
    };
    resize();
    view.addEventListener("resize", resize);
    view.addEventListener("scroll", resize, true);
    viewport?.addEventListener("resize", resize);
    viewport?.addEventListener("scroll", resize);
    const observer = view.ResizeObserver && new view.ResizeObserver(resize);
    observer?.observe(anchor);
    return () => {
      observer?.disconnect();
      viewport?.removeEventListener("scroll", resize);
      viewport?.removeEventListener("resize", resize);
      view.removeEventListener("scroll", resize, true);
      view.removeEventListener("resize", resize);
    };
  }, [anchor, open, revision]);
  return useMemo(() => bounds ? { ...bounds, right: "auto", bottom: "auto" } : initialBounds, [bounds]);
}
