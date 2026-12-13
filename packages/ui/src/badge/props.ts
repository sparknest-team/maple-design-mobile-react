import { type HTMLAttributes, type ReactNode } from 'react'
import { componentSizes, semanticStatuses, type SemanticStatus, type ComponentSize } from '../utils/constants'
export interface BadgeProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'content'> {
  content?: string | number
  badgeContent?: ReactNode
  description?: string
  dot?: boolean
  max?: number
  show?: boolean
  showZero?: boolean
  offsetX?: number
  offsetY?: number
  textColor?: string
  mode?: BadgeMode
  position?: BadgePosition
  inlinePosition?: BadgeInlinePosition
  size?: ComponentSize
  status?: SemanticStatus
  variant?: BadgeVariant
}

export type BadgeInstance = HTMLSpanElement
const modes = ['floating', 'inline'] as const
export type BadgeMode = (typeof modes)[number]
const positions = ['top-right', 'top-left', 'bottom-right', 'bottom-left', 'left', 'right'] as const
export type BadgePosition = (typeof positions)[number]
const inlinePositions = ['start', 'end'] as const
export type BadgeInlinePosition = (typeof inlinePositions)[number]
const variants = ['default', 'outline', 'tonal'] as const
export type BadgeVariant = (typeof variants)[number]

export const badgeProps = {
  description: String,
  dot: Boolean,
  max: { type: Number, default: 99, validator: (value: unknown) => typeof value === 'number' && Number.isFinite(value) && value >= 0 },
  show: { type: Boolean, default: true },
  showZero: { type: Boolean, default: false },
  offsetX: { type: Number, default: 0, validator: Number.isFinite },
  offsetY: { type: Number, default: 0, validator: Number.isFinite },
  color: String,
  textColor: String,
  content: { type: [Number, String], validator: (value: unknown) =>
    typeof value === 'string' || (typeof value === 'number' && Number.isFinite(value) && value >= 0) },
  mode: { type: String, default: 'floating', validator: (value: unknown) => modes.includes(value as BadgeMode) },
  position: { type: String, default: 'top-right', validator: (value: unknown) => positions.includes(value as BadgePosition) },
  inlinePosition: { type: String, default: 'end', validator: (value: unknown) => inlinePositions.includes(value as BadgeInlinePosition) },
  variant: { type: String, default: 'default', validator: (value: unknown) => variants.includes(value as BadgeVariant) },
  size: { type: String, default: 'md', validator: (value: unknown) => componentSizes.includes(value as ComponentSize) },
  status: { type: String, default: 'danger', validator: (value: unknown) => semanticStatuses.includes(value as SemanticStatus) },
} as const
