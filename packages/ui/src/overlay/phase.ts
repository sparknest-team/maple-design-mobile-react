import { useLayoutEffect } from "../_utils/use-layout-effect";
import { useRef, useState } from "react";

type Phase = "closed" | "opening" | "opened" | "closing";
type Events = {
  onOpen?: () => void;
  onOpened?: () => void;
  onClose?: () => void;
  onClosed?: () => void;
};
function millis(time: string) {
  return (parseFloat(time) || 0) * (time.trim().endsWith("ms") ? 1 : 1000);
}
function readTransitions(node: HTMLElement) {
  const transitions = new Map<string, number>();
  const style = node.ownerDocument.defaultView?.getComputedStyle(node);
  if (!style) return transitions;
  const properties = style.transitionProperty.split(",");
  const durations = style.transitionDuration.split(",");
  const delays = style.transitionDelay.split(",");
  properties.forEach((property, index) => {
    const name = property.trim();
    if (!name || name === "none") return;
    // The last entry matching a property supplies its duration and delay.
    if (name === "all") transitions.clear();
    transitions.set(name, millis(durations[index % durations.length]) + millis(delays[index % delays.length]));
  });
  return transitions;
}
export function useOverlayPhase(
  open: boolean,
  node: HTMLElement | null,
  events: Events,
  base: string,
  property = "opacity",
  appear = true,
) {
  const [last, setLast] = useState(open),
    [phase, setPhase] = useState<Phase>(open ? (appear ? "opening" : "opened") : "closed"),
    [ever, setEver] = useState(open);
  if (last !== open) {
    setLast(open);
    setPhase(open ? "opening" : "closing");
    if (open) setEver(true);
  }
  const callbacks = useRef(events),
    notified = useRef<boolean | undefined>(undefined);
  useLayoutEffect(() => {
    callbacks.current = events;
  });
  useLayoutEffect(() => {
    if (notified.current !== open) {
      const first = notified.current === undefined;
      notified.current = open;
      if (open) {
        callbacks.current.onOpen?.();
        if (first && !appear) callbacks.current.onOpened?.();
      }
      else if (!first) callbacks.current.onClose?.();
    }
  }, [open, appear]);
  useLayoutEffect(() => {
    if (!node || (phase !== "opening" && phase !== "closing")) return;
    const view = node.ownerDocument.defaultView;
    if (!view) return;
    const entering = phase === "opening",
      active = base + "-" + (entering ? "enter" : "leave") + "-active",
      edge = base + "-" + (entering ? "enter-from" : "leave-to");
    let live = true,
      frame = 0,
      timer = 0;
    const finish = () => {
      if (!live) return;
      live = false;
      setPhase(entering ? "opened" : "closed");
      if (entering) callbacks.current.onOpened?.();
      else callbacks.current.onClosed?.();
    };
    if (entering) {
      // Commit the start style before enabling the transition, including on a reused panel.
      const previous = node.style.getPropertyValue("transition-property");
      const priority = node.style.getPropertyPriority("transition-property");
      node.style.setProperty("transition-property", "none", "important");
      node.classList.add(edge);
      void node.offsetWidth;
      node.style.setProperty("transition-property", previous, priority);
    }
    node.classList.add(active);
    void node.offsetWidth;
    const transitions = readTransitions(node);
    const totalFor = (name: string) => transitions.get(name) ?? transitions.get("all") ?? 0;
    const duration = property === "*" ? Math.max(0, ...transitions.values()) : totalFor(property);
    const end = (event: TransitionEvent) => {
      if (event.target !== node || event.pseudoElement) return;
      if (property !== "*" && event.propertyName !== property) return;
      if (totalFor(event.propertyName) === duration) finish();
    };
    if (duration > 0) {
      // Hidden documents can suspend animation frames while the layer still owns a scroll lock.
      timer = view.setTimeout(finish, duration + 60);
      const finishAfterMotion = () => {
        const running = !node.ownerDocument.hidden && node.getAnimations?.().some(animation =>
          "transitionProperty" in animation && animation.playState === "running" &&
          (property === "*" || animation.transitionProperty === property),
        );
        if (!running) finish();
        else timer = view.setTimeout(finishAfterMotion, 34);
      };
      frame = view.requestAnimationFrame(() => {
        if (!live) return;
        node.addEventListener("transitionend", end);
        node.classList.toggle(edge, !entering);
        void node.offsetWidth;
        view.clearTimeout(timer);
        timer = view.setTimeout(finishAfterMotion, duration + 40);
      });
    } else queueMicrotask(finish);
    return () => {
      live = false;
      view.cancelAnimationFrame?.(frame);
      view.clearTimeout(timer);
      node.removeEventListener("transitionend", end);
      node.classList.remove(active, edge);
    };
  }, [phase, node, base, property]);
  return { phase, ever };
}
