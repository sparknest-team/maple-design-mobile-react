"use client";
import { isDevelopment } from "../_utils/development";
import { forwardRef, useContext, type CSSProperties, type HTMLAttributes } from 'react'
import { RowContext, breakpoints, type Breakpoint } from '../row/context'
import type { ColBreakpoint, ColSizeDescriptor, FlexType } from './props'
import { formatColOrder, isColCount, isColOrder, normalizeColBreakpoint } from './validation'
export type ColProps = ColSizeDescriptor & Partial<Record<Breakpoint, ColBreakpoint>> & HTMLAttributes<HTMLDivElement> & { flex?: FlexType }
import { withPropsDefaults } from "../_utils/with-props-defaults"
import { colProps } from "./props"

const ColControl = forwardRef<HTMLDivElement,ColProps>(function Col({span=24,offset,order,flex,xs,sm,md,lg,xl,xxl,className,style,...attrs},ref){
  if (isDevelopment) {
    const checked = { span, offset, order, flex, xs, sm, md, lg, xl, xxl }
    for (const key of Object.keys(checked) as (keyof typeof checked)[]) {
      const value = checked[key]
      if (value !== undefined && !colProps[key].validator(value)) {
        console.warn(`[Col] Invalid ${key}`)
      }
    }
  }
  const {x,y,div} = useContext(RowContext)
  if(div) return <div {...attrs} ref={ref} className={className} style={style}/>
  const classes = ['mp-col','mp-col--span-'+(isColCount(span)?span:24)]
  const css: CSSProperties & Record<string,unknown> = {
    paddingLeft:x?x/2:undefined,paddingRight:x?x/2:undefined,paddingTop:y?y/2:undefined,paddingBottom:y?y/2:undefined,
  }
  if (isColCount(offset)) classes.push('mp-col--offset-'+offset)
  const applyOrder = (n: number | undefined,suffix: string) => {
    if(!isColOrder(n)) return
    classes.push('mp-col--order'+suffix)
    css['--mp-col-order'+suffix] = formatColOrder(n)
  }
  applyOrder(order,'')
  const sizes = {xs,sm,md,lg,xl,xxl}
  for (const key of Object.keys(breakpoints) as Breakpoint[]) {
    const config = normalizeColBreakpoint(sizes[key])
    for(const prop of ['span','offset'] as const) if(isColCount(config[prop])) classes.push('mp-col--'+prop+'-'+key+'-'+config[prop])
    applyOrder(config.order,'-'+key)
  }
  if(typeof flex==='number' && Number.isFinite(flex) && flex>=0) css.flex=flex+' 1 0%'
  if(typeof flex==='string' && flex.trim()) css.flex=/^\d*\.?\d+(px|em|rem|%|vw|vh)$/.test(flex)?'0 0 '+flex:flex
  if(css.flex !== undefined) css.width='auto'
  return <div {...attrs} ref={ref} className={[...classes,className].filter(Boolean).join(' ')} style={{...css,...style}}/>
})
export const Col = withPropsDefaults<ColProps, HTMLDivElement>(ColControl, colProps)
