export { Carousel as default, Carousel, CarouselItem } from './Carousel'
export type { CarouselInstance, CarouselItemInstance, CarouselSlotProps, CarouselProps, CarouselItemProps } from './Carousel'
export type { CarouselToOptions } from './useCarouselNavigation'
export type { CarouselAutoPlayConfig } from './useCarouselAutoplay'
export { carouselProps, carouselItemProps } from './props'
export { Carousel as _CarouselComponent, CarouselItem as _CarouselItemComponent } from './Carousel'
export type { CarouselInstance as CarouselExpose } from './Carousel'

import type { CarouselItemProps, CarouselProps } from './Carousel'
export type CarouselIndicatorPosition = NonNullable<CarouselProps['indicatorPosition']>
export type CarouselOrientation = NonNullable<CarouselProps['orientation']>
export interface CarouselChangeData {
  index: number
  previousIndex: number
  isManual: boolean
}

export type CarouselEmits = Pick<CarouselProps, 'onChange'>
export type CarouselSlots = Pick<CarouselProps, 'children' | 'renderPrev' | 'renderNext' | 'renderIndicator'>
export type CarouselItemSlots = Pick<CarouselItemProps, 'children'>
