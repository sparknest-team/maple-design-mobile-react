import { isColBreakpoint, isColCount, isColFlex, isColOrder } from './validation'

export type FlexType = number | string | 'initial' | 'auto' | 'none'

export type ColSizeDescriptor = {
  span?: number
  offset?: number
  order?: number
}

export type ColBreakpoint = number | ColSizeDescriptor

export type ColInstance = HTMLDivElement

export const colProps = {
  /**
   * 栅格占位格数
   */
  span: {
    type: Number,
    default: 24,
    validator: isColCount,
  },
  /**
   * 栅格逻辑起点的间隔格数
   */
  offset: { type: Number, validator: isColCount },
  /**
   * 对元素进行排序
   */
  order: { type: Number, validator: isColOrder },
  /**
   * < 576px 响应式栅格
   */
  xs: {
    type: [Number, Object],
    validator: isColBreakpoint,
  },
  /**
   * >= 576px 响应式栅格
   */
  sm: {
    type: [Number, Object],
    validator: isColBreakpoint,
  },
  /**
   * >= 768px 响应式栅格
   */
  md: {
    type: [Number, Object],
    validator: isColBreakpoint,
  },
  /**
   * >= 992px 响应式栅格
   */
  lg: {
    type: [Number, Object],
    validator: isColBreakpoint,
  },
  /**
   * >= 1200px 响应式栅格
   */
  xl: {
    type: [Number, Object],
    validator: isColBreakpoint,
  },
  /**
   * >= 1600px 响应式栅格
   */
  xxl: {
    type: [Number, Object],
    validator: isColBreakpoint,
  },
  /**
   * 设置 flex 布局属性
   */
  flex: {
    type: [Number, String],
    validator: isColFlex,
  },
}
