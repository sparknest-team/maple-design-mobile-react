"use client"
import { isDevelopment } from "../_utils/development";
import { Children, Fragment, forwardRef, isValidElement, type CSSProperties, type ReactNode } from 'react'
import { withPropsDefaults } from '../_utils/with-props-defaults'
import { dividerProps, isPreset, type DividerInstance, type DividerProps } from './props'


function toLength(value: string | number) {
  const numeric = Number(value)
  return Number.isFinite(numeric) ? numeric + 'px' : String(value).trim()
}

function hasDividerContent(children: ReactNode): boolean {
  return Children.toArray(children).some(child => {
    if (isValidElement<{ children?: ReactNode }>(child) && child.type === Fragment) {
      return hasDividerContent(child.props.children)
    }
    return typeof child !== 'string' || child.trim() !== ''
  })
}

const DividerControl = forwardRef<DividerInstance, DividerProps>(function Divider({
  orientation = 'horizontal', inset, spacing = 'md', textAlign = 'center', description, type = 'solid',
  hairline, thickness, color, opacity, children, className, style, ...attrs
}, ref) {
  if (isDevelopment) {
    const checked = { orientation, inset, spacing, textAlign, type, thickness, opacity }
    for (const key of Object.keys(checked) as (keyof typeof checked)[]) {
      if (checked[key] != null && !dividerProps[key].validator(checked[key])) {
        console.warn(`[Divider] Invalid ${key}: ${String(checked[key])}`)
      }
    }
  }
  const axis = dividerProps.orientation.validator(orientation) ? orientation : 'horizontal'
  const align = dividerProps.textAlign.validator(textAlign) ? textAlign : 'center'
  const line = dividerProps.type.validator(type) ? type : 'solid'
  const hasChild = hasDividerContent(children)
  const classes = [
    'mp-divider', 'mp-divider--orientation-' + axis, 'mp-divider--text-align-' + align,
    'mp-divider--type-' + line, (hasChild || description) && 'mp-divider--with-text',
    hairline && 'mp-divider--hairline', className,
  ]
  const css: CSSProperties & Record<string, unknown> = {}
  for (const [kind, raw] of [['spacing', spacing], ['inset', inset]] as const) {
    const value = typeof raw === 'string' ? raw.trim() : raw
    if (!dividerProps[kind].validator(value)) {
      if (kind === 'spacing') classes.push('mp-divider--spacing-md')
      continue
    }
    if (isPreset(value)) {
      classes.push('mp-divider--' + kind + '-' + value)
      continue
    }
    const [start, end = start] = Array.isArray(value) ? value : [value]
    const first = toLength(start)
    const last = toLength(end)
    const inline = (axis === 'horizontal') === (kind === 'inset')
    css[inline ? 'marginInlineStart' : 'marginBlockStart'] = first
    css[inline ? 'marginInlineEnd' : 'marginBlockEnd'] = last
    if (kind === 'inset') css[inline ? 'maxWidth' : 'maxHeight'] = `calc(100% - ${first} - ${last})`
  }
  if (!hairline && dividerProps.thickness.validator(thickness)) css['--mp-divider-border-width'] = thickness + 'px'
  if (color) css['--mp-divider-color'] = color
  if (dividerProps.opacity.validator(opacity)) css.opacity = css['--mp-divider-opacity'] = opacity
  return <div role="separator" aria-orientation={axis} {...attrs} ref={ref}
    className={classes.filter(Boolean).join(' ')} style={{...css, ...style}}>
    {hasChild ? children : description && <span className="mp-divider__text">{description}</span>}
  </div>
})

export const Divider = withPropsDefaults<DividerProps, DividerInstance>(DividerControl, dividerProps)
