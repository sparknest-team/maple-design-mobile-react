"use client";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { type CSSProperties } from "react";
import { useThemeScope } from "../theme-provider/ThemeProvider";
import { createPortal } from "react-dom";
import { acquireScrollLock } from "../overlay/scroll-lock";
import { Loading } from "./Loading";
import type { LoadingProps } from "./props";

export interface LoadingOverlayProps extends Pick<LoadingProps, "loading" | "tip" | "type" | "size" | "color" | "hideIcon" | "radius"> {
  host: HTMLElement | null;
  fullscreen?: boolean;
  background?: string;
}

export type LoadingDirectiveOptions = Omit<LoadingOverlayProps, "host" | "loading"> & { loading: boolean };

const busyHosts = new WeakMap<HTMLElement, { count: number; previous: string | null }>();
const positionedHosts = new WeakMap<HTMLElement, { count: number; owned: boolean }>();
const lockedBodies = new WeakMap<HTMLElement, { count: number; owned: boolean; releaseScrollLock: () => void }>();
function acquireClass(element: HTMLElement, className: string, registry: typeof positionedHosts, required: boolean) {
  let entry = registry.get(element);
  if (!entry) {
    entry = {count: 0, owned: required && !element.classList.contains(className)};
    registry.set(element, entry);
    if (entry.owned) element.classList.add(className);
  }
  const lease = entry;
  lease.count++;
  return () => {
    if (--lease.count > 0) return;
    if (lease.owned) element.classList.remove(className);
    registry.delete(element);
  };
}
function acquireFullscreenLock(body: HTMLElement, className: string) {
  let entry = lockedBodies.get(body);
  if (!entry) {
    const owned = !body.classList.contains(className);
    const releaseScrollLock = acquireScrollLock(body, { reserveScrollBar: true });
    if (owned) body.classList.add(className);
    entry = { count: 0, owned, releaseScrollLock };
    lockedBodies.set(body, entry);
  }
  const lease = entry;
  lease.count++;
  let released = false;
  return () => {
    if (released) return;
    released = true;
    if (--lease.count > 0) return;
    if (lease.owned) body.classList.remove(className);
    lease.releaseScrollLock();
    lockedBodies.delete(body);
  };
}
function acquireBusy(host: HTMLElement) {
  const entry = busyHosts.get(host) ?? {count: 0, previous: host.getAttribute("aria-busy")};
  busyHosts.set(host, entry);
  entry.count++;
  host.setAttribute("aria-busy", "true");
  return () => {
    if (--entry.count > 0) return;
    busyHosts.delete(host);
    if (host.getAttribute("aria-busy") !== "true") return;
    if (entry.previous == null) host.removeAttribute("aria-busy");
    else host.setAttribute("aria-busy", entry.previous);
  };
}
export function LoadingOverlay({host, loading = false, fullscreen = false, background, ...props}: LoadingOverlayProps) {
  const themeScope = useThemeScope();
  useLayoutEffect(() => {
    if (!host || !loading) return;
    const doc = host.ownerDocument;
    const releaseBusy = acquireBusy(host);
    const releaseClass = fullscreen
      ? acquireFullscreenLock(doc.body, "mp-loading-parent--hidden")
      : acquireClass(host, "mp-loading-parent--relative", positionedHosts, doc.defaultView?.getComputedStyle(host).position === "static");
    return () => { releaseBusy(); releaseClass(); };
  }, [host, loading, fullscreen]);
  if (!host || !loading) return null;
  const style = background ? { "--mp-loading-overlay-background-color": background } as CSSProperties : undefined;
  return createPortal(<div {...themeScope} className={"mp-loading-directive" + (fullscreen ? " mp-loading-directive--fullscreen" : "")}
    style={{...themeScope?.style, ...style}} onClickCapture={event => {
      if (!event.nativeEvent.composedPath().includes(event.currentTarget)) return;
      event.preventDefault();
      event.stopPropagation();
    }}>
    <Loading {...props} loading><span className="mp-loading-directive__placeholder" aria-hidden="true" /></Loading>
  </div>, fullscreen ? host.ownerDocument.body : host);
}
