"use client";
import { isDevelopment } from "../_utils/development";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { forwardRef, useCallback, useImperativeHandle, useRef, useState, type HTMLAttributes, type ReactNode } from "react";
import { floor, motion, toNumber } from "@maple-design/shared-react";

type Numeric = number | string;
const parse = (value: Numeric) => typeof value === "string" ? parseFloat(value) : value;
const finite = (value: Numeric) => Number.isFinite(parse(value)) ? parse(value) : 0;
export const countToProps = {
  from: {type:[String,Number],default:0,validator:(value: Numeric) => Number.isFinite(parse(value))},
  to: {type:[String,Number],default:0,validator:(value: Numeric) => Number.isFinite(parse(value))},
  duration: {type:[String,Number],default:2000,validator:(value: Numeric) => Number.isFinite(parse(value)) && parse(value) >= 0},
  precision: {type:[String,Number],default:0,validator:(value: Numeric) => Number.isInteger(parse(value)) && Math.abs(parse(value)) <= 292},
  autoStart: {type:Boolean,default:true},
  timingFunction: {type:Function},
} as const;
export interface CountToExpose { start: () => void; pause: () => void; reset: () => void }
export type CountToInstance = CountToExpose;
export type CountToEmits = {end: []};
export interface CountToSlots { children?: (scope: {value: number}) => ReactNode }
export interface CountToProps extends Omit<HTMLAttributes<HTMLDivElement>,"children">, CountToSlots {
  from?: Numeric;
  to?: Numeric;
  duration?: Numeric;
  precision?: Numeric;
  autoStart?: boolean;
  timingFunction?: (progress:number) => number;
  onEnd?: () => void;
}
const CountToControl = forwardRef<CountToInstance, CountToProps>(function CountTo({
  from = 0, to = 0, duration = 2000, precision = 0, autoStart = true, timingFunction, onEnd, children, className, ...attrs
}, ref) {
  const [value,setValue] = useState(() => finite(from));
  const latest = useRef({from,to,duration,autoStart,timingFunction,onEnd});
  useLayoutEffect(() => {latest.current = {from,to,duration,autoStart,timingFunction,onEnd};});
  const playback = useRef<ReturnType<typeof motion> | null>(null);
  const active = useRef(false);
  const resetPending = useRef(false);
  const resetPlayback = useCallback((shouldStart: boolean) => {
    playback.current?.reset();
    const options = latest.current;
    const start = finite(options.from), target = finite(options.to);
    setValue(start);
    playback.current = motion({from:start,to:target,duration:Number.isFinite(target-start) ? toNumber(options.duration) : 0,
      timingFunction:options.timingFunction,frame:({value,done}) => {
        setValue(value);
        if (done) latest.current.onEnd?.();
      }});
    if (shouldStart) playback.current.start();
  }, []);
  const resume = useRef(false);
  useImperativeHandle(ref, () => ({
    reset() {
      if (active.current) resetPlayback(latest.current.autoStart);
      else {
        resetPending.current = true;
        resume.current = latest.current.autoStart;
      }
    },
    start() { if (active.current) playback.current?.start(); },
    pause() { resume.current = false; playback.current?.pause(); },
  }), [resetPlayback]);
  const previous = useRef<{from:Numeric;to:Numeric;duration:Numeric} | null>(null);
  useLayoutEffect(() => {
    active.current = true;
    const last = previous.current;
    if (!last || !Object.is(from,last.from) || !Object.is(to,last.to) || !Object.is(duration,last.duration)) {
      previous.current = {from,to,duration};
      resetPending.current = false;
      resetPlayback(latest.current.autoStart);
    } else if (resetPending.current) {
      resetPending.current = false;
      resetPlayback(resume.current);
    } else if (resume.current) {
      playback.current?.start();
    }
    return () => {
      active.current = false;
      resume.current = playback.current?.getState() === "running";
      playback.current?.pause();
    };
  }, [from,to,duration,resetPlayback]);
  useLayoutEffect(() => {
    if (isDevelopment) {
      for (const [key,input] of [["from",from],["to",to],["precision",precision],["duration",duration]] as const) {
        if (!countToProps[key].validator(input)) console.warn(`[CountTo] Invalid ${key}: ${input}`);
      }
    }
  }, [from,to,precision,duration]);
  const displayValue = floor(value,toNumber(precision));
  return <div {...attrs} className={["mp-count-to",className].filter(Boolean).join(" ")}>{children ? children({value:displayValue}) : displayValue}</div>;
});

export const CountTo = withPropsDefaults<CountToProps, CountToInstance>(
  CountToControl, countToProps,
);
