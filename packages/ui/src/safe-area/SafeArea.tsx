'use client'
import { isDevelopment } from "../_utils/development";
import { createElement, forwardRef, type CSSProperties, type HTMLAttributes } from 'react'
import { withPropsDefaults } from '../_utils/with-props-defaults'

export const safeAreaEdges = ['top', 'right', 'bottom', 'left'] as const
export type SafeAreaEdge = typeof safeAreaEdges[number]
export type SafeAreaInsets = Partial<Record<SafeAreaEdge, number>>
export type SafeAreaInstance = HTMLElement
export interface SafeAreaProps extends HTMLAttributes<HTMLElement> {
  edges?: readonly SafeAreaEdge[]
  insets?: SafeAreaInsets
  consume?: boolean
  tag?: string
}

export const safeAreaProps = {
  edges: {
    type: Array,
    default: () => [...safeAreaEdges],
    validator: (value: unknown) => Array.isArray(value) && value.every(edge => safeAreaEdges.includes(edge)),
  },
  insets: Object,
  consume: { type: Boolean, default: true },
  tag: { type: String, default: 'div' },
} as const

function variables(insets?: SafeAreaInsets | null) {
  const vars: Record<string, string> = {}
  for (const edge of safeAreaEdges) {
    const value = insets?.[edge]
    if (value === undefined) continue
    if (!Number.isFinite(value) || value < 0) {
      throw new TypeError(`SafeArea ${edge} must be a finite non-negative number in CSS pixels`)
    }
    vars['--mp-safe-area-' + edge] = value + 'px'
  }
  return vars
}

export function setSafeAreaInsets(insets: SafeAreaInsets | null, target?: HTMLElement) {
  const vars = variables(insets)
  const host = target ?? (typeof document === 'undefined' ? undefined : document.documentElement)
  if (!host) return
  for (const edge of safeAreaEdges) {
    const name = '--mp-safe-area-' + edge
    if (name in vars) host.style.setProperty(name, vars[name])
    else host.style.removeProperty(name)
  }
}


const SafeAreaControl = forwardRef<SafeAreaInstance, SafeAreaProps>(function SafeArea({
  tag = 'div', edges = safeAreaEdges, insets, consume = true, className, style, ...attrs
}, ref) {
  if (isDevelopment && !safeAreaProps.edges.validator(edges)) {
    console.warn('[SafeArea] Invalid edges')
  }
  const classes = ['mp-safe-area', ...edges.map(edge => 'mp-safe-area--' + edge), consume && 'mp-safe-area--consume', className]
  return createElement(tag, { ...attrs, ref, className: classes.filter(Boolean).join(' '), style: { ...variables(insets), ...style } as CSSProperties })
})

export const SafeArea = Object.assign(withPropsDefaults<SafeAreaProps, SafeAreaInstance>(SafeAreaControl, safeAreaProps), {
  setInsets: setSafeAreaInsets,
})
