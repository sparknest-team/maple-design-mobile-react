import type { Message } from '../types'

export const peopleSelectDefaults = {
  'peopleSelect.call': '拨打电话',
  'peopleSelect.chat': '聊天',
} satisfies Partial<Message>
