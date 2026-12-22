import dayjs from "dayjs";
import {
  formatDateValue,
  outputDateValue,
  parseDateValue,
  sameDateSelection,
  type DateValueOptions,
} from "./date-value";
import type { DatePoint } from "./time-zone";
import type { DateShortcut } from "./use-date-panel-tools";
import type { DateSelection } from "./use-date-selection";

function hasSelectionValue(candidate: DateSelection) {
  if (candidate === undefined || candidate === null || candidate === "") {
    return false;
  }
  return Array.isArray(candidate)
    ? candidate.length > 0 &&
        Array.from(candidate).every(
          (part) => part !== undefined && part !== null && part !== "",
        )
    : true;
}

export function isShortcutSelected(
  candidate: DateSelection,
  draft: DateSelection,
  options: DateValueOptions,
) {
  return (
    hasSelectionValue(candidate) &&
    hasSelectionValue(draft) &&
    sameDateSelection(candidate, draft, options)
  );
}

export function formatShortcutSummary(
  candidate: DateSelection,
  options: DateValueOptions & { multiple?: boolean },
): string {
  if (!hasSelectionValue(candidate)) {
    return "";
  }
  if (Array.isArray(candidate)) {
    if (options.multiple) {
      return Array.from(candidate)
        .map((part) => formatDateValue(part, options))
        .filter(Boolean)
        .join(", ");
    }
    const start = parseDateValue(candidate[0], options);
    const end = parseDateValue(candidate[1], options);
    if (!start || !end) {
      return "";
    }
    if (
      options.showTime &&
      typeof options.format !== "function" &&
      (!options.type || options.type === "date")
    ) {
      const startDay = start.format("YYYY-MM-DD");
      const endDay = end.format("YYYY-MM-DD");
      if (startDay === endDay) {
        return `${start.format("MM-DD HH:mm")} – ${end.format("HH:mm")}`;
      }
      const hasClock =
        start.hour() !== 0 ||
        start.minute() !== 0 ||
        end.hour() !== 0 ||
        end.minute() !== 0;
      if (Math.abs(end.valueOf() - start.valueOf()) <= 48 * 3600 * 1000 && hasClock) {
        return `${start.format("MM-DD HH:mm")} – ${end.format("MM-DD HH:mm")}`;
      }
      return `${startDay} – ${endDay}`;
    }
    const startText = formatDateValue(candidate[0], options);
    const endText = formatDateValue(candidate[1], options);
    return startText && endText ? `${startText} – ${endText}` : "";
  }
  return formatDateValue(candidate as Exclude<DateSelection, readonly unknown[]>, options);
}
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
