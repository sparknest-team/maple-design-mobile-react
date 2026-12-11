import type { HTMLAttributes } from 'react'
import { componentSizes, type ComponentSize } from '../utils/constants'

export type DividerInstance = HTMLDivElement
export type DividerSizePreset = ComponentSize
type Length = number | string
export type DividerSize = Length | [Length] | [Length, Length]
export type DividerOrientation = 'horizontal' | 'vertical'
export type DividerTextAlign = 'start' | 'center' | 'end'
export type DividerType = 'dashed' | 'dotted' | 'solid' | 'double'

export interface DividerProps extends HTMLAttributes<HTMLDivElement> {
  orientation?: DividerOrientation
  inset?: DividerSize
  spacing?: DividerSize
  textAlign?: DividerTextAlign
  description?: string
  type?: DividerType
  hairline?: boolean
  thickness?: number
  opacity?: number
}

export function isPreset(value: unknown): value is DividerSizePreset {
  return componentSizes.includes(value as ComponentSize)
}

function isLength(value: unknown) {
  if (typeof value === 'number') return Number.isFinite(value)
  if (typeof value !== 'string') return false
  const text = value.trim()
  if (!text || isPreset(text) || /^[+-]?(?:Infinity|NaN)$/.test(text)) return false
  return ![Infinity, -Infinity].includes(Number(text))
}

function validSize(value: unknown): value is DividerSize {
  if (Array.isArray(value)) {
    return (value.length === 1 || value.length === 2) && Array.from(value).every(isLength)
  }
  return (typeof value === 'string' && isPreset(value.trim())) || isLength(value)
}

export const dividerProps = {
  inset: { type: [Number, String, Array], validator: validSize },
  spacing: { type: [Number, String, Array], default: 'md', validator: validSize },
  orientation: { type: String, default: 'horizontal', validator: (v: unknown) => v === 'horizontal' || v === 'vertical' },
  textAlign: { type: String, default: 'center', validator: (v: unknown) => v === 'start' || v === 'center' || v === 'end' },
  description: String,
  type: { type: String, default: 'solid', validator: (v: unknown) => ['solid', 'double', 'dashed', 'dotted'].includes(v as string) },
  hairline: Boolean,
  thickness: { type: Number, validator: (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v) && v >= 1 },
  color: String,
  opacity: { type: Number, validator: (v: unknown): v is number => typeof v === 'number' && v >= 0 && v <= 1 },
} as const
