"use client";
import { isDevelopment } from "../_utils/development";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { forwardRef, useRef, useState, type CSSProperties, type HTMLAttributes, type ReactNode } from "react";
import dayjs from "dayjs";
import { motion } from "@maple-design/shared-react";

type StatisticValue = number | string | Date;
export interface StatisticSlots {
  children?: ReactNode;
  title?: ReactNode;
  prefix?: ReactNode;
  suffix?: ReactNode;
  extra?: ReactNode;
}
export interface StatisticProps extends Omit<HTMLAttributes<HTMLDivElement>,"title" | "prefix">, StatisticSlots {
  value?: StatisticValue;
  format?: string;
  start?: boolean;
  precision?: number;
  separator?: string;
  showGroupSeparator?: boolean;
  tabularNums?: boolean;
  animation?: boolean;
  animationDuration?: number;
  valueFrom?: number;
  placeholder?: string;
  valueStyle?: CSSProperties;
}
export type StatisticInstance = HTMLDivElement;
export const statisticProps = {
  title:String, value:{type:[Number,String,Object],validator:(v:StatisticValue) => typeof v !== "number" || Number.isFinite(v)},
  format:{type:String,default:"HH:mm:ss"},extra:String,prefix:String,suffix:String,start:{type:Boolean,default:true},
  precision:{type:Number,default:0,validator:(v:number) => Number.isInteger(v) && v >= 0 && v <= 100},
  separator:String,showGroupSeparator:{type:Boolean,default:false},tabularNums:{type:Boolean,default:false},
  animation:{type:Boolean,default:false},animationDuration:{type:Number,default:2000,validator:(v:number) => Number.isFinite(v) && v >= 0},
  valueFrom:{type:Number,default:undefined,validator:Number.isFinite},placeholder:String,valueStyle:Object,
} as const;
const base = "mp-statistic";
const element = (name:string) => base + "__" + name;

function useStatisticValue(value: StatisticValue | undefined, valueFrom: number | undefined, animation: boolean,
  duration: number, start: boolean) {
  const origin = typeof valueFrom === "number" && Number.isFinite(valueFrom) ? valueFrom : 0;
  const enabled = animation && typeof value === "number" && Number.isFinite(value - origin);
  const [current,setCurrent] = useState(origin);
  const previous = useRef<{value?:StatisticValue;valueFrom?:number;animation:boolean;duration:number;start:boolean} | null>(null);
  const playback = useRef<ReturnType<typeof motion> | null>(null);
  const resume = useRef(false);
  useLayoutEffect(() => {
    const last = previous.current;
    const changed = !last || !Object.is(last.value,value) || !Object.is(last.valueFrom,valueFrom) ||
      !Object.is(last.duration,duration) || last.animation !== animation;
    previous.current = {value,valueFrom,animation,duration,start};
    if (enabled && (changed || (start && !last?.start))) {
      playback.current?.reset();
      playback.current = motion({from:origin,to:value,duration:statisticProps.animationDuration.validator(duration) ? duration : 0,
        frame:({value}) => setCurrent(value)});
      setCurrent(origin);
      if (start) playback.current.start();
    } else if (enabled && start && resume.current) {
      playback.current?.start();
    }
    return () => {
      resume.current = playback.current?.getState() === "running";
      playback.current?.pause();
    };
  }, [value,valueFrom,origin,animation,duration,start,enabled]);
  return enabled ? current : value;
}
function formattedNumber(value:number, precision:number, group:boolean, separator:string) {
  const places = statisticProps.precision.validator(precision) ? precision : 0;
  const factor = 10 ** places;
  const scaled = value * factor;
  const [integer,decimal] = (Number.isFinite(scaled) ? Math.round(scaled) / factor : value).toFixed(places).split(".");
  const whole = group ? Number(integer).toLocaleString("en-US").replace(/,/g, () => separator || ",") : integer;
  return <><span className={element("value-integer")}>{whole}</span>{decimal && <span className={element("value-decimal")}>{"." + decimal}</span>}</>;
}
const StatisticControl = forwardRef<StatisticInstance, StatisticProps>(function Statistic({
  value,title,prefix,suffix,extra,children,format = "HH:mm:ss",start = true,precision = 0,separator = ",",showGroupSeparator = false,
  tabularNums = false,animation = false,animationDuration = 2000,valueFrom,placeholder,valueStyle,className,...attrs
},ref) {
  const current = useStatisticValue(value,valueFrom,animation,animationDuration,start);
  useLayoutEffect(() => {
    if (!isDevelopment) return;
    const inputs = {value:typeof value === "number" ? value : undefined,valueFrom,precision,animationDuration};
    for (const key of Object.keys(inputs) as (keyof typeof inputs)[]) {
      const input = inputs[key];
      if (input !== undefined && !statisticProps[key].validator(input)) console.warn(`[Statistic] Invalid ${key}: ${input}`);
    }
  }, [value,valueFrom,precision,animationDuration]);
  const custom = children !== undefined && children !== null && typeof children !== "boolean";
  let display: ReactNode;
  if (value === undefined && custom) display = children;
  else if (typeof current === "number" && Number.isFinite(current)) display = formattedNumber(current,precision,showGroupSeparator,separator);
  else if (current instanceof Date && Number.isFinite(current.getTime())) display = dayjs(current).format(format);
  else display = current == null ? null : String(current);
  return <div {...attrs} ref={ref} className={[base,className].filter(Boolean).join(" ")}>
    {title != null && title !== "" && <div className={element("title")}>{title}</div>}
    <div className={element("content")}>
      <div className={[element("value"),tabularNums && element("value--tabular-nums")].filter(Boolean).join(" ")} style={valueStyle}>
        {value === undefined && !custom ? <span>{placeholder}</span> : <>
          {prefix != null && prefix !== "" && <span className={element("prefix")}>{prefix}</span>}
          {display}
          {suffix != null && suffix !== "" && <span className={element("suffix")}>{suffix}</span>}
        </>}
      </div>
      {extra != null && extra !== "" && <div className={element("extra")}>{extra}</div>}
    </div>
  </div>;
});

export const Statistic = withPropsDefaults<StatisticProps, StatisticInstance>(
  StatisticControl, statisticProps,
);
