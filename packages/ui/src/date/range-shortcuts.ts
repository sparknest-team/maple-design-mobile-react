import dayjs from "dayjs";
import { outputDateValue, parseDateValue, type DateValueOptions } from "./date-value";
import type { DatePoint } from "./time-zone";
import type { DateShortcut } from "./use-date-panel-tools";
/** Evaluate relative ranges at selection time, rather than when the panel first opened. */
export function currentRangeShortcuts(
  options: DateValueOptions & { dayStartOfWeek?: number },
  translate: (key: string) => string,
  now = new Date(),
): DateShortcut[] {
  const end = dayjs(now).millisecond(0);
  const calendarEnd = parseDateValue(end.toDate(), options) ?? end;
  const range = (start: Pick<DatePoint, "toDate">) => [
    outputDateValue(start.toDate(), options),
    outputDateValue(end.toDate(), options),
  ];
  return [
    { label: translate("dateQuick.today"), value: range(calendarEnd.startOf("day")) },
    { label: translate("dateQuick.last24Hours"), value: range(end.subtract(24, "hour")) },
    {
      label: translate("dateQuick.thisWeek"),
      value: range(
        calendarEnd
          .subtract((calendarEnd.day() - (options.dayStartOfWeek ?? 0) + 7) % 7, "day")
          .startOf("day"),
      ),
    },
    { label: translate("dateQuick.last7Days"), value: range(end.subtract(7, "day")) },
    { label: translate("dateQuick.last15Minutes"), value: range(end.subtract(15, "minute")) },
    { label: translate("dateQuick.last30Days"), value: range(end.subtract(30, "day")) },
    { label: translate("dateQuick.last30Minutes"), value: range(end.subtract(30, "minute")) },
    { label: translate("dateQuick.last90Days"), value: range(end.subtract(90, "day")) },
    { label: translate("dateQuick.lastHour"), value: range(end.subtract(1, "hour")) },
    { label: translate("dateQuick.lastYear"), value: range(end.subtract(1, "year")) },
  ];
}
