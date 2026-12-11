import type { ReactNode } from "react";

export interface CalendarSummaryRenderers {
  renderYear?: (scope: { year: string }) => ReactNode;
  renderMonth?: (scope: { year: string; month: string }) => ReactNode;
  renderDate?: (scope: { week: string; year: string; month: string; date: string }) => ReactNode;
  renderRange?: (scope: { choose: string[] }) => ReactNode;
  renderMultiple?: (scope: { choose: string[] }) => ReactNode;
}

export function withoutCalendarSummary<T extends Record<keyof CalendarSummaryRenderers, unknown>>({
  renderYear: _year, renderMonth: _month, renderDate: _day,
  renderRange: _range, renderMultiple: _multiple, ...rest
}: T) {
  return rest;
}
