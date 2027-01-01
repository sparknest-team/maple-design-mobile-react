import type { Message } from '../types'

export const dialogDefaults = {
  dialogTitle: '提示',
  dialogConfirmButtonText: '确认',
  dialogCancelButtonText: '取消',
} satisfies Partial<Message>
