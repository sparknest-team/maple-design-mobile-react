import type { Breakpoint } from './context'
type ResponsiveValue = Partial<Record<Breakpoint, number>>
import { isRowGutter, rowAligns, rowJustifies } from './validation'

export type RowJustify = 'start' | 'center' | 'end' | 'space-around' | 'space-between'

export type RowAlign = 'start' | 'center' | 'end' | 'stretch'

export type RowGutter = number | ResponsiveValue | [number | ResponsiveValue, number | ResponsiveValue]

export type RowInstance = HTMLDivElement

export const rowProps = {
  /**
   * 栅格间隔（px），默认水平、垂直均为 16。数值和响应式对象仅控制水平间距，也支持 [水平, 垂直] 数组。
   */
  gutter: {
    type: [Number, Object, Array],
    default: (): [number, number] => [16, 16],
    validator: isRowGutter,
  },
  /**
   * 水平对齐方式（justify-content）
   */
  justify: {
    type: String,
    default: 'start',
    validator:
      (value: unknown) => rowJustifies.includes(value as RowJustify),
  },
  /**
   * 竖直对齐方式（align-items）
   */
  align: {
    type: String,
    default: 'start',
    validator:
      (value: unknown) => rowAligns.includes(value as RowAlign),
  },
  /**
   * Col 是否支持换行
   */
  wrap: {
    type: Boolean,
    default: true,
  },
  /**
   * 开启后 Row/Col 仅作为普通 div，不附带栅格样式
   */
  div: Boolean,
}
