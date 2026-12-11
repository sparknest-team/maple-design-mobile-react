export { Carousel as default, Carousel, CarouselItem } from './Carousel'
export type { CarouselInstance, CarouselItemInstance, CarouselSlotScope, CarouselProps, CarouselItemProps } from './Carousel'
export type { CarouselToOptions } from './useCarouselNavigation'
export type { CarouselAutoPlayConfig } from './useCarouselAutoplay'
export { carouselProps, carouselItemProps } from './props'
export { Carousel as _CarouselComponent, CarouselItem as _CarouselItemComponent } from './Carousel'
export type { CarouselInstance as CarouselExpose } from './Carousel'

import type { CarouselItemProps, CarouselProps } from './Carousel'
export type CarouselArrowType = NonNullable<CarouselProps['showArrow']>
export type CarouselTriggerEvent = NonNullable<CarouselProps['trigger']>
export type CarouselIndicatorType = NonNullable<CarouselProps['indicatorType']>
export type CarouselIndicatorPosition = NonNullable<CarouselProps['indicatorPosition']>
export type CarouselOrientation = NonNullable<CarouselProps['orientation']>
export type CarouselEffect = NonNullable<CarouselProps['effect']>
export interface CarouselChangeData {
  slideNumber: number
  previousSlideNumber: number
  isManual: boolean
}

export type CarouselEmits = Pick<CarouselProps, 'onChange' | 'onValueChange'>
export type CarouselSlots = Pick<CarouselProps, 'children' | 'renderPrev' | 'renderNext' | 'renderIndicator'>
export type CarouselItemSlots = Pick<CarouselItemProps, 'children'>
