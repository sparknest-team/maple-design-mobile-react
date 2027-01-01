import type { Message } from '../types'

export const loadingDefaults = {
  'loading.text': '加载中',
  infiniteScrollLoadingText: '加载中',
  infiniteScrollFinishedText: '没有更多了',
  infiniteScrollErrorText: '加载失败，点击重试',
} satisfies Partial<Message>
