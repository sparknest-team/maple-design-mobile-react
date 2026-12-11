import { dateUsesSeconds, outputDateValue, parseDateValue, type DateValueOptions } from './date-value'

export function currentDateValue(options: DateValueOptions & { dayStartOfWeek?: number }, now = new Date()) {
  let point = parseDateValue(now, options)
  if (!point) {
    return undefined
  }
  const type = options.type ?? 'date'
  if (type === 'year' || type === 'month' || type === 'quarter') {
    point = point.startOf(type)
  } else if (type === 'week') {
    point = point.subtract((point.day() - (options.dayStartOfWeek ?? 0) + 7) % 7, 'day').startOf('day')
  } else if (!options.showTime) {
    point = point.startOf('day')
  } else {
    point = point.set('millisecond', 0)
    if (!dateUsesSeconds(options)) {
      point = point.set('second', 0)
    }
  }
  return outputDateValue(point.toDate(), options)
}
