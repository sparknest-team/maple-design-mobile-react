import type { DateDisabledTime, DateRules } from './date-rules'
import { parseDateValue, resolveDateClock, type DateSide } from './date-value'
import type { DisabledTime } from './time-constraints'

function dateTimeBlocked(current: Date, options: DateRules, side: DateSide) {
  const minimum = parseDateValue(options.min, options)
  const maximum = parseDateValue(options.max, options)
  const wall = parseDateValue(current, options)
  return function blocked(unit: 'hour' | 'minute' | 'second', hour: number, minute = 0, second = 0) {
    const civil = (minute: number, second: number) => wall && resolveDateClock(
      wall,
      [hour, minute, second].map(part => String(part).padStart(2, '0')).join(':'), options,
    )
    let date = civil(minute, second)
    let last = date ? date.valueOf() + (unit === 'hour' ? 3600000 : unit === 'minute' ? 60000 : 1000) - 1 : undefined
    if (unit === 'hour') {
      // Some zones skip only half an hour. Keep the remaining part selectable.
      for (let candidate = 0; !date && candidate < 60; candidate++) {
        date = civil(candidate, 0)
      }
      let end = civil(59, 59)
      for (let candidate = 58; !end && candidate >= 0; candidate--) {
        end = civil(candidate, 59)
      }
      last = end ? end.valueOf() + 999 : undefined
    }
    if (
      !date ||
      last === undefined ||
      (options.min !== undefined && !minimum) ||
      (options.max !== undefined && !maximum)
    ) {
      return true
    }
    if ((minimum && last < minimum.valueOf()) || (maximum && date.valueOf() > maximum.valueOf())) {
      return true
    }
    const value = date.toDate()
    if (options.disabledDate?.(value, side)) {
      return true
    }
    const rules = options.disabledTime?.(value, side)
    if (rules?.disabledHours?.().includes(hour)) {
      return true
    }
    if (unit !== 'hour' && rules?.disabledMinutes?.(hour).includes(minute)) {
      return true
    }
    return unit === 'second' && Boolean(rules?.disabledSeconds?.(hour, minute).includes(second))
  }
}

/** Evaluate only the requested candidate; quick choices do not need every second in a minute. */
export function dateTimeDisabledPredicates(current: Date, options: DateRules, side: DateSide = 'start'): DisabledTime {
  const blocked = dateTimeBlocked(current, options, side)
  const wall = parseDateValue(current, options)
  const candidates = new Map<string, boolean>()
  function candidate(unit: 'hour' | 'minute' | 'second', hour: number, minute = 0, second = 0) {
    const key = `${unit}:${hour}:${minute}:${second}`
    if (!candidates.has(key)) candidates.set(key, blocked(unit, hour, minute, second))
    return candidates.get(key)!
  }
  return {
    hours: (hour) => candidate('hour', hour),
    minutes: (minute, hour = wall?.hour() ?? 0) => candidate('minute', hour, minute),
    seconds: (second, hour = wall?.hour() ?? 0, minute = wall?.minute() ?? 0) =>
      candidate('second', hour, minute, second),
  }
}

/** Hierarchical time constraints: a partly available hour/minute must remain selectable. */
export function dateTimeDisabledRules(current: Date, options: DateRules, side: DateSide = 'start'): DateDisabledTime {
  const predicates = dateTimeDisabledPredicates(current, options, side)
  const indices = (length: number, test: (index:number)=>boolean) => Array.from({length}, (_, i)=>i).filter(test)
  return {
    disabledHours: () => indices(24, hour => predicates.hours!(hour)),
    disabledMinutes: hour => indices(60, minute => predicates.minutes!(minute, hour)),
    disabledSeconds: (hour, minute) => indices(60, second => predicates.seconds!(second, hour, minute)),
  }
}
