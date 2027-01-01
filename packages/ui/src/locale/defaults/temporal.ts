import type { Message } from '../types'

export const temporalDefaults = {
  'common.clear': '清空',
  'fieldPresentation.rangeStart': '开始',
  'fieldPresentation.rangeEnd': '结束',
  pickerTitle: '请选择',
  pickerConfirmButtonText: '确认',
  pickerCancelButtonText: '取消',
  timeRangeOrderError: '结束时间不能早于开始时间，请调整起止时间',
  datePickerNowButtonText: '此刻',
  datePickerColumnHour: '时',
  datePickerColumnMinute: '分',
  datePickerColumnSecond: '秒',
  timePickerHint: '选择时间',
  timeRangeStart: '开始时间',
  timeRangeEnd: '结束时间',
  timeRangeNextDay: '次日',
} satisfies Partial<Message>
