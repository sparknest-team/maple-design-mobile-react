import type { Message } from '../types'

export const miscDefaults = {
  'form.required': '#{field}不能为空',
  'form.editing': '请先完成当前字段编辑',
  'fab.actions': '操作',
  'indexBar.navigation': '索引导航',
  'numberKeyboard.label': '数字键盘',
  'numberKeyboard.delete': '删除',
  'numberKeyboard.done': '完成',
  cascaderPickerDoneButtonText: '完成',
} satisfies Partial<Message>
