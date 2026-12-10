import { useLayoutEffect } from "../_utils/use-layout-effect";
import { useRef, useState } from "react";
import { Context } from "./index";

export function allocateZIndex(floor = Context.zIndex, count = 1) {
  Context.zIndex = Math.max(floor, Context.zIndex) + count;
  return Context.zIndex;
}

export function usePopupZIndex(open: boolean, count = 1) {
  const [level, setLevel] = useState(2000);
  const active = useRef(false);
  useLayoutEffect(() => {
    if (open && !active.current) setLevel(allocateZIndex(Context.zIndex, count));
    active.current = open;
  }, [open, count]);
  return level;
}
