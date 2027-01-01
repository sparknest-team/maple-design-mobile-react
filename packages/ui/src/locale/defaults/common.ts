import type { Message } from '../types'

export const commonDefaults = {
  'common.back': '返回',
  'common.close': '关闭',
  'common.placeholderSelect': '请选择',
  'common.increase': '增加数值',
  'common.decrease': '减少数值',
  'common.clear': '清空',
  'common.showPassword': '显示密码',
  'common.hidePassword': '隐藏密码',
} satisfies Partial<Message>
