import type { HTMLAttributes, ReactNode } from 'react'
import { componentSizes, type ComponentSize } from '../utils/constants'

const aligns = ['flex-start', 'flex-end', 'center', 'baseline', 'stretch'] as const
const justifies = ['flex-start', 'flex-end', 'center', 'space-around', 'space-between', 'space-evenly'] as const

export type SpaceAlign = typeof aligns[number]
export type SpaceJustify = typeof justifies[number]
export type SpaceDirection = 'row' | 'column'
export type SpaceInternalSize = ComponentSize
type Length = string | number
export type SpaceSize = Length | [Length, Length]
export type SpaceInstance = HTMLDivElement
export interface SpaceProps extends HTMLAttributes<HTMLDivElement> {
  size?: SpaceSize
  wrap?: boolean
  direction?: SpaceDirection
  justify?: SpaceJustify
  align?: SpaceAlign
  block?: boolean
  split?: ReactNode
}

export function preset(value: unknown): value is ComponentSize {
  return componentSizes.includes(value as ComponentSize)
}
function length(value: unknown) {
  if (typeof value === 'number') return Number.isFinite(value) && value >= 0
  if (typeof value !== 'string') return false
  const text = value.trim()
  if (!text || preset(text) || /^[+-]?(?:Infinity|NaN)$/.test(text)) return false
  const numeric = Number(text)
  return Number.isNaN(numeric) || (Number.isFinite(numeric) && numeric >= 0)
}
function validSize(value: unknown): value is SpaceSize {
  if (Array.isArray(value)) return value.length === 2 && Array.from(value).every(length)
  return (typeof value === 'string' && preset(value.trim())) || length(value)
}
export const spaceProps = {
  size: { type: [String, Number, Array], default: 'md', validator: validSize },
  wrap: { type: Boolean, default: false },
  direction: { type: String, default: 'row', validator: (v: unknown) => v === 'row' || v === 'column' },
  justify: { type: String, default: 'flex-start', validator: (v: unknown) => justifies.includes(v as SpaceJustify) },
  align: { type: String, validator: (v: unknown) => aligns.includes(v as SpaceAlign) },
  block: { type: Boolean, default: true },
} as const
