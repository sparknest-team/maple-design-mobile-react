"use client";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { forwardRef, useImperativeHandle, useState, type HTMLAttributes, type ReactNode } from "react";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { createClock, duration, parseFormat, splitTime, type CountdownTimeData } from "./clock";

export type { CountdownTimeData } from "./clock";
export interface CountdownSlots { children?: (time: CountdownTimeData) => ReactNode }
export interface CountdownProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "children">, CountdownSlots {
  time?: number | string;
  format?: string;
  autoStart?: boolean;
  onChange?: (time: CountdownTimeData) => void;
  onEnd?: () => void;
}
export interface CountdownExpose { start: () => void; pause: () => void; reset: () => void }
export type CountdownInstance = CountdownExpose;
export type CountdownEmits = {change:[time:CountdownTimeData]; end:[]};
export const countdownProps = {
  time: {type:[String,Number],default:0},
  format: {type:String,default:"HH:mm:ss"},
  autoStart: {type:Boolean,default:true},
} as const;

const CountdownControl = forwardRef<CountdownInstance,CountdownProps>(function Countdown({
  time = 0, format = "HH:mm:ss", autoStart = true, onChange, onEnd, children, className, ...attrs
}, ref) {
  const [data,setData] = useState(() => splitTime(duration(time)));
  const [clock] = useState(() => createClock(setData));
  useImperativeHandle(ref, () => clock.controls, [clock]);
  useLayoutEffect(() => { clock.configure({time,autoStart,onChange,onEnd}); });
  useLayoutEffect(() => {
    clock.activate();
    return clock.suspend;
  }, [clock]);
  return <div {...attrs} className={["mp-countdown",className].filter(Boolean).join(" ")}>
    {children ? children(data) : parseFormat(format,data)}
  </div>;
});

export const Countdown = withPropsDefaults<CountdownProps, CountdownInstance>(CountdownControl, countdownProps);
