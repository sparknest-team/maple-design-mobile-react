"use client";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { forwardRef, useImperativeHandle, useRef, useState } from "react";
import { watchCardOwner } from "../card/owner";
import { ContainerPortal } from "../utils/ContainerPortal";
import { usePortalDirection } from "../locale-provider/direction";
import { useThemeScope } from "../theme-provider/ThemeProvider";
import { bindDragTouch } from "./touch";
import { constrain, measureDrag, type Point } from "./geometry";
import { dragProps, type DragInstance, type DragProps } from "./props";

const DragControl = forwardRef<DragInstance, DragProps>(function Drag({ axis = "xy", attraction, boundary, disabled, zIndex = 90, popupContainer,
  style, className, onClick, dir, ...attrs }, ref) {
  const local = popupContainer === false;
  const theme = useThemeScope();
  const [origin, setOrigin] = useState<HTMLSpanElement | null>(null);
  const direction = usePortalDirection(origin, dir);
  const [node, setNode] = useState<HTMLDivElement | null>(null);
  const [position, setPosition] = useState<Point | null>(null);
  const positioned = useRef(false);
  const [transition, setTransition] = useState(false);
  const binding = useRef<ReturnType<typeof bindDragTouch> | undefined>(undefined);
  const commands = useRef<DragInstance | null>(null);
  const { top, bottom, left, right } = boundary ?? {};
  useImperativeHandle(ref, () => ({
    resize: () => commands.current?.resize(),
    reset: () => commands.current?.reset(),
  }), []);
  useLayoutEffect(() => {
    if (!node) return;
    const element: HTMLDivElement = node;
    const bounds = { top, bottom, left, right };
    return watchCardOwner(element, doc => {
      const view = doc.defaultView;
      if (!view) return () => {};
      const isCurrentDocument = () => element.isConnected && element.ownerDocument === doc;
      const box = measureDrag(element, local, bounds);
      setPosition(current => {
        if (!current) return current;
        const next = constrain(current, box);
        return next.x === current.x && next.y === current.y ? current : next;
      });
      const drag = disabled ? undefined : bindDragTouch(element, { axis, attraction, local, boundary: bounds,
        isPositioned: () => positioned.current,
        position(next, animate) {
          positioned.current = true;
          setPosition(next);
          setTransition(animate);
        },
        transition: setTransition,
      });
      function resize() {
        if (!isCurrentDocument() || !positioned.current) return;
        const measured = measureDrag(element, local, bounds);
        const next = constrain(measured, measured);
        drag?.rebase(next);
        setPosition(current => current && next);
      }
      binding.current = drag;
      commands.current = {
        resize,
        reset() {
          if (!isCurrentDocument()) return;
          drag?.cancel();
          positioned.current = false;
          setTransition(false);
          setPosition(null);
        },
      };
      view.addEventListener("resize", resize);
      return () => {
        commands.current = null;
        binding.current = undefined;
        drag?.release();
        view.removeEventListener("resize", resize);
      };
    });
  }, [node, disabled, axis, attraction, local, popupContainer, top, bottom, left, right]);
  const surface = <div {...theme} {...attrs} ref={setNode} dir={direction}
    className={["mp-drag", "mp--box", local && "mp-drag--local", transition && "mp-drag--transition", className].filter(Boolean).join(" ")}
    onClick={event => {
      if (commands.current && event.nativeEvent.composedPath().includes(event.currentTarget) && !binding.current?.suppressClick())
        onClick?.(event);
    }}
    style={{ ...theme?.style, zIndex, ...style, ...(position && { top: 0, left: 0, right: "auto", bottom: "auto", transform: `translate(${position.x}px, ${position.y}px)` }) }} />;
  return <ContainerPortal popupContainer={popupContainer} onAnchorChange={setOrigin}>{surface}</ContainerPortal>;
});

export const Drag = withPropsDefaults<DragProps, DragInstance>(DragControl, dragProps);
