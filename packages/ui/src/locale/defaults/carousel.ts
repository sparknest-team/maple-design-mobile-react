import type { Message } from '../types'

export const carouselDefaults = {
  'carousel.label': '轮播',
  'carousel.previous': '上一页',
  'carousel.next': '下一页',
  'carousel.slide': '第 {index} 页，共 {total} 页',
  'carousel.goto': '切换到第 {index} 页',
} satisfies Partial<Message>
