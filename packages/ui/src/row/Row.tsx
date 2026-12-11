"use client";
import { isDevelopment } from "../_utils/development";
import { forwardRef, useImperativeHandle, useRef, type HTMLAttributes } from 'react'
import { RowContext, breakpoints, type Breakpoint } from './context'

import {useViewportWidth} from "./viewport";

import { normalizeRowGutter, rowAligns, rowJustifies } from './validation'
import type { RowGutter, RowAlign, RowJustify } from './props'

type Gutter = number | Partial<Record<Breakpoint, number>>
export interface RowProps extends HTMLAttributes<HTMLDivElement> {
  gutter?: RowGutter
  align?: RowAlign
  justify?: RowJustify
  wrap?: boolean
  div?: boolean
}
function resolveGap(value: Gutter, width: number) {
  if (typeof value === 'number') return Number.isFinite(value) ? Math.max(0,value) : 0
  for (const key of (Object.keys(breakpoints) as Breakpoint[]).reverse()) {
    const gap = value[key]
    if (breakpoints[key] <= width && gap !== undefined && Number.isFinite(gap) && gap >= 0) return gap
  }
  return 0
}
import { withPropsDefaults } from "../_utils/with-props-defaults"
import { rowProps } from "./props"

const RowControl = forwardRef<HTMLDivElement,RowProps>(function Row({gutter=[16,16],align='start',justify='start',wrap=true,div=false,className,style,children,...attrs},ref){
  if (isDevelopment) {
    const checked = { gutter, align, justify }
    for (const key of Object.keys(checked) as (keyof typeof checked)[]) {
      const value = checked[key]
      if (value !== undefined && !rowProps[key].validator(value)) {
        console.warn(`[Row] Invalid ${key}`)
      }
    }
  }
  const [h,v] = normalizeRowGutter(gutter)
  const responsive = typeof h === 'object' || typeof v === 'object'
  const row = useRef<HTMLDivElement>(null)
  useImperativeHandle(ref, () => row.current!, [])
  const width = useViewportWidth(responsive, row)
  const x = resolveGap(h,width), y = resolveGap(v,width)
  const margin = div ? {} : {marginLeft:x ? -x/2:undefined,marginRight:x ? -x/2:undefined,marginTop:y ? -y/2:undefined,marginBottom:y ? -y/2:undefined}
  const effectiveAlign = rowAligns.includes(align) ? align : 'start'
  const effectiveJustify = rowJustifies.includes(justify) ? justify : 'start'
  const classes = div ? [] : ['mp-row','mp-row--align-'+effectiveAlign,'mp-row--justify-'+effectiveJustify,!wrap && 'mp-row--nowrap']
  return <RowContext.Provider value={{x,y,div}}><div {...attrs} ref={row} className={[...classes,className].filter(Boolean).join(' ')} style={{...margin,...style}}>{children}</div></RowContext.Provider>
})
export const Row = withPropsDefaults<RowProps, HTMLDivElement>(RowControl, rowProps)
