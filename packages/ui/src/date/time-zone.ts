import dayjs, { type Dayjs } from 'dayjs'
import utc from 'dayjs/plugin/utc.js'

dayjs.extend(utc)

type CalendarStep = 'year' | 'month' | 'week' | 'day' | 'hour' | 'minute' | 'second' | 'millisecond'
type CalendarUnit = CalendarStep | 'quarter'
type CalendarField = Exclude<CalendarStep, 'week'> | 'date'

export interface DatePoint {
  format(pattern?: string): string
  toDate(): Date
  toISOString(): string
  valueOf(): number
  year(): number
  month(): number
  date(): number
  day(): number
  hour(): number
  minute(): number
  second(): number
  millisecond(): number
  quarter(): number
  week(): number
  daysInMonth(): number
  utcOffset(): number
  set(unit: CalendarField, value: number): DatePoint
  add(value: number, unit: CalendarStep): DatePoint
  subtract(value: number, unit: CalendarStep): DatePoint
  startOf(unit: CalendarUnit): DatePoint
  endOf(unit: CalendarUnit): DatePoint
  isSame(other: number, unit?: CalendarStep): boolean
  isAfter(other: number, unit?: CalendarStep): boolean
  isBefore(other: number, unit?: CalendarStep): boolean
}

const hour = 3_600_000
const formatters = new Map<string, Intl.DateTimeFormat | undefined>()
const offsetsByDay = new Map<string, Set<number>>()
const civilInstants = new Map<string, number | undefined>()
const zoneNames = new Map<string, Intl.DateTimeFormat>()

function cache<K, V>(map: Map<K, V>, key: K, value: V, limit = 512) {
  if (map.size >= limit) map.delete(map.keys().next().value!)
  map.set(key, value)
  return value
}

function formatterFor(zone: string) {
  if (formatters.has(zone)) return formatters.get(zone)
  try {
    return cache(formatters, zone, new Intl.DateTimeFormat('en-US', {
      timeZone: zone, calendar: 'gregory', numberingSystem: 'latn', hourCycle: 'h23',
      year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric',
      era: 'short',
    }), 64)
  } catch {
    return cache(formatters, zone, undefined, 64)
  }
}

export function validTimeZone(zone: string) {
  return formatterFor(zone) !== undefined
}

/** Offset in milliseconds so historical offsets with seconds also round-trip. */
function offsetAt(instant: number, zone: string) {
  const parts = Object.fromEntries(formatterFor(zone)!.formatToParts(instant).map(({ type, value }) => [type, value]))
  const year = Number(parts.year)
  const wall = new Date(0)
  wall.setUTCFullYear(parts.era === 'BC' ? 1 - year : year, Number(parts.month) - 1, Number(parts.day))
  wall.setUTCHours(Number(parts.hour) % 24, Number(parts.minute), Number(parts.second))
  return wall.getTime() - Math.floor(instant / 1000) * 1000
}

function resolveCivil(stamp: number, zone: string, preferredOffset?: number) {
  const dayKey = zone + '|' + Math.floor(stamp / (24 * hour))
  const offsets = offsetsByDay.get(dayKey) ?? cache(offsetsByDay, dayKey, new Set(
    [-36, -12, 0, 12, 36].map(delta => offsetAt(stamp + delta * hour, zone)),
  ), 64)
  let first: number | undefined
  let advanced: number | undefined
  for (const offset of offsets) {
    const instant = stamp - offset
    const actualOffset = offsetAt(instant, zone)
    if (actualOffset === offset) {
      if (offset === preferredOffset) return instant
      if (first === undefined || instant < first) first = instant
    } else if (preferredOffset !== undefined && actualOffset > offset &&
      (advanced === undefined || instant < advanced)) {
      advanced = instant
    }
  }
  // Calendar arithmetic moves forward through a gap. Strict text input supplies no preferred offset.
  return first ?? advanced
}

/** Keep calendar fields in UTC-backed storage, separate from the actual instant. */
class ZonedDate implements DatePoint {
  private readonly wall: Dayjs
  private readonly offset: number

  constructor(private readonly instant: number, private readonly zone: string, locale: string, offset = offsetAt(instant, zone)) {
    this.offset = offset
    this.wall = dayjs.utc(instant + offset).locale(locale)
  }

  year() { return this.wall.year() }
  month() { return this.wall.month() }
  date() { return this.wall.date() }
  day() { return this.wall.day() }
  hour() { return this.wall.hour() }
  minute() { return this.wall.minute() }
  second() { return this.wall.second() }
  millisecond() { return this.wall.millisecond() }
  quarter() { return this.wall.quarter() }
  week() { return this.wall.week() }
  daysInMonth() { return this.wall.daysInMonth() }
  utcOffset() { return this.offset / 60_000 }
  valueOf() { return this.instant }
  toDate() { return new Date(this.instant) }
  toISOString() { return this.toDate().toISOString() }

  format(pattern = 'YYYY-MM-DDTHH:mm:ssZ') {
    return this.wall.format(pattern.replace(/\[[^\]]*\]|ZZ?|zzz|z|X|x/g, token => {
      if (token.startsWith('[')) return token
      if (token === 'X') return '[' + Math.floor(this.instant / 1000) + ']'
      if (token === 'x') return '[' + this.instant + ']'
      if (token === 'Z' || token === 'ZZ') {
        const minutes = Math.abs(Math.trunc(this.utcOffset()))
        const sign = this.offset < 0 ? '-' : '+'
        const hours = String(Math.floor(minutes / 60)).padStart(2, '0')
        const remainder = String(minutes % 60).padStart(2, '0')
        return '[' + sign + hours + (token === 'Z' ? ':' : '') + remainder + ']'
      }
      const style = token === 'z' ? 'short' : 'long'
      const key = this.zone + '|' + style
      const formatter = zoneNames.get(key) ?? cache(zoneNames, key, new Intl.DateTimeFormat('en-US', {
        timeZone: this.zone, timeZoneName: style,
      }), 64)
      const part = formatter.formatToParts(this.instant).find(part => part.type === 'timeZoneName')
      return '[' + (part?.value ?? '') + ']'
    }))
  }

  withLocale(locale: string) {
    return new ZonedDate(this.instant, this.zone, locale, this.offset)
  }

  private withWall(wall: Dayjs) {
    const instant = resolveCivil(wall.valueOf(), this.zone, this.offset)
    return new ZonedDate(instant ?? wall.valueOf() - this.offset, this.zone, wall.locale())
  }

  set(unit: CalendarField, value: number) { return this.withWall(this.wall.set(unit, value)) }
  add(value: number, unit: CalendarStep) { return this.withWall(this.wall.add(value, unit)) }
  subtract(value: number, unit: CalendarStep) { return this.withWall(this.wall.subtract(value, unit)) }
  startOf(unit: CalendarUnit) { return this.withWall(this.wall.startOf(unit)) }
  endOf(unit: CalendarUnit) { return this.withWall(this.wall.endOf(unit)) }

  isSame(other: number, unit?: CalendarStep) {
    return unit ? !this.isAfter(other, unit) && !this.isBefore(other, unit) : this.instant === other
  }

  isAfter(other: number, unit?: CalendarStep) {
    return (unit ? this.startOf(unit).instant : this.instant) > other
  }

  isBefore(other: number, unit?: CalendarStep) {
    return (unit ? this.endOf(unit).instant : this.instant) < other
  }
}

export function formatDatePoint(point: DatePoint, locale: string, format: string) {
  if (point instanceof ZonedDate) return point.withLocale(locale).format(format)
  return dayjs.isDayjs(point) ? point.locale(locale).format(format) : point.format(format)
}

export function zonedInstant(instant: number, locale: string, zone: string): DatePoint {
  return new ZonedDate(instant, zone, locale)
}

/** Strict civil time to instant. Gaps fail closed and folds choose the earliest instant. */
export function zonedCivilDate(text: string, format: string, locale: string, zone: string): DatePoint | undefined {
  if (!validTimeZone(zone)) return undefined
  const parse = dayjs.utc as unknown as (text: string, format: string, locale: string, strict: boolean) => Dayjs
  const civil = parse(text, format, locale, true)
  if (!civil.isValid()) return undefined
  const stamp = civil.valueOf()
  const key = zone + '|' + stamp
  const instant = civilInstants.has(key) ? civilInstants.get(key) : cache(civilInstants, key, resolveCivil(stamp, zone))
  return instant === undefined ? undefined : zonedInstant(instant, locale, zone)
}
