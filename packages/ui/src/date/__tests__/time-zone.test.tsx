import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render } from '@testing-library/react'
import { Date as DateInput } from '../index'
import { fromCalendarValue, toCalendarValue } from '../calendar-value'
import { isDateDisabled } from '../date-rules'
import { dateTimeDisabledPredicates, dateTimeDisabledRules } from '../date-time-rules'
import { dateEventPayload, formatDateValue, outputDateValue, parseDateText, parseDateValue } from '../date-value'

describe('explicit calendar time zone', () => {
  const options = { timeZone: 'America/New_York', showTime: true, valueFormat: 'timestamp' }
  it('projects instants without changing Date/timestamp values', () => {
    const instant = Date.parse('2026-11-01T03:30:00Z')
    expect(formatDateValue(instant, options)).toBe('2026-10-31 23:30:00')
    expect(toCalendarValue(instant, options)).toBe('2026-10-31 23:30:00')
    expect(fromCalendarValue('2026-10-31 23:30:00', options)).toBe(instant)
    expect(outputDateValue(new Date(instant), { ...options, valueFormat: 'Date' })).toEqual(new Date(instant))
    expect(dateEventPayload(instant, options).dates).toEqual(new Date(instant))
  })
  it('rejects DST gaps and chooses the earliest fold instant consistently', () => {
    expect(fromCalendarValue('2026-03-08 02:30:00', options)).toBeUndefined()
    expect(fromCalendarValue('2026-11-01 01:30:00', options)).toBe(Date.parse('2026-11-01T05:30:00Z'))
    expect(parseDateText('2026-03-08 02:30:00', options)).toBeUndefined()
  })
  it('applies wall time bounds and passes actual instants to rules', () => {
    const rules = { ...options, min: Date.parse('2026-03-08T07:30:00Z'), max: Date.parse('2026-03-08T09:00:00Z') }
    expect(isDateDisabled(Date.parse('2026-03-08T07:29:00Z'), rules)).toBe(true)
    expect(isDateDisabled(Date.parse('2026-03-08T07:30:00Z'), rules)).toBe(false)
    const time = dateTimeDisabledRules(new Date('2026-03-08T12:00:00Z'), rules)
    expect(time.disabledHours?.()).toContain(2)
    expect(time.disabledHours?.()).not.toContain(3)
    expect(time.disabledMinutes?.(3)).toContain(29)
    expect(time.disabledMinutes?.(3)).not.toContain(30)
  })
  it('keeps strings civil, validates zones and supports independent instances', () => {
    expect(parseDateValue('2026-11-01', { timeZone: 'Asia/Shanghai' })?.toISOString()).toBe('2026-10-31T16:00:00.000Z')
    expect(parseDateValue('2026-11-01', { timeZone: 'UTC' })?.toISOString()).toBe('2026-11-01T00:00:00.000Z')
    expect(parseDateValue('2026-11-01', { timeZone: 'Invalid/Zone' })).toBeUndefined()
    expect(isDateDisabled('2026-11-01', { timeZone: 'Invalid/Zone' })).toBe(true)
  })
})

it('displays and commits explicit zone times during a gap in the system zone', () => {
  vi.stubEnv('TZ', 'America/New_York')
  const options = { timeZone: 'Europe/Paris', showTime: true, valueFormat: 'timestamp' } as const
  const initial = new Date('2026-03-08T01:15:00.123Z')
  const choice = '2026-03-08 02:30:00'
  const expected = new Date('2026-03-08T01:30:00Z')
  try {
    expect(dateEventPayload(initial, options)).toEqual({ dates: initial, texts: '2026-03-08 02:15:00' })
    expect(formatDateValue(initial, { ...options, format: 'HH:mm Z ZZ [x] x' }))
      .toBe('02:15 +01:00 +0100 x ' + initial.getTime())
    expect(outputDateValue(expected, { ...options, valueFormat: 'YYYY-MM-DD HH:mm:ss' })).toBe(choice)
    expect(fromCalendarValue(choice, options)).toBe(expected.getTime())
    expect(dateTimeDisabledPredicates(initial, options).minutes?.(30, 2)).toBe(false)
    const onValueChange = vi.fn()
    const onChange = vi.fn()
    const view = render(<DateInput {...options} editMode="direct" defaultValue={initial.getTime()}
      onValueChange={onValueChange} onChange={onChange} />)
    try {
      const input = (view.getByRole('combobox') as HTMLInputElement)
      expect(input.value).toBe('2026-03-08 02:15:00')
      fireEvent.change(input, { target: { value: choice } })
      fireEvent.keyDown(input, { key: 'Enter' })
      expect(onValueChange).toHaveBeenCalledWith(expected.getTime())
      expect(onChange.mock.calls[0]?.slice(0, 2)).toEqual([expected.getTime(), expected])
      expect(input.value).toBe(choice)
    } finally {
      view.unmount()
    }
  } finally {
    vi.unstubAllEnvs()
  }
})

it.each([
  ['America/New_York', '2026-03-08T12:00:00Z', 2, 30, true, 3, 0],
  ['Australia/Lord_Howe', '2026-10-03T18:00:00Z', 2, 29, false, 2, 30],
] as const)('skips missing local clock times in %s without an explicit timeZone', (
  zone, day, gapHour, gapMinute, wholeHourMissing, nextHour, nextMinute,
) => {
  vi.stubEnv('TZ', zone)
  try {
    const rules = dateTimeDisabledPredicates(new Date(day), { showTime: true })
    expect(rules.hours?.(gapHour)).toBe(wholeHourMissing)
    expect(rules.minutes?.(gapMinute, gapHour)).toBe(true)
    expect(rules.seconds?.(0, gapHour, gapMinute)).toBe(true)
    expect(rules.seconds?.(0, nextHour, nextMinute)).toBe(false)
  } finally {
    vi.unstubAllEnvs()
  }
})
