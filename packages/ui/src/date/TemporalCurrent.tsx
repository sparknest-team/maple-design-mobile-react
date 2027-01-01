import type { ReactNode } from "react";
import { IconCalendar } from "@maple-design/icons-react/icon-calendar";
import { IconClockCircle } from "@maple-design/icons-react/icon-clock-circle";
import { Button } from "../button";
import { dateDefaults } from "../locale/defaults/date";
import { useI18n } from "../locale/runtime";

interface TemporalCurrentProps {
  range?: boolean;
  toggleOnly?: boolean;
  children?: ReactNode;
  date: string;
  clock?: string;
  switchValue?: string;
  timeView?: boolean;
  onToggle?: () => void;
}

export function TemporalCurrent({ range, toggleOnly, children, date, clock, switchValue, timeView, onToggle }: TemporalCurrentProps) {
  const { t } = useI18n(dateDefaults);
  const prefix = range ? "mp-date-range-picker" : "mp-date-picker";
  const toggleLabel = t(timeView ? "datePickerHint" : "timePickerHint");
  return <div className={prefix + "__current mp-temporal-current" + (toggleOnly ? " mp-temporal-current--toggle-only" : "")} aria-live={toggleOnly ? undefined : "polite"}>
    {children}
    {!toggleOnly && <div className={prefix + "__current-date mp-temporal-current__date"}>
      <span className={prefix + "__current-value mp-temporal-current__value"}>{date}</span>
    </div>}
    {onToggle && <div className={prefix + "__current-time mp-temporal-current__time"}>
      {!toggleOnly && <span className={prefix + "__current-time-value mp-temporal-current__time-value"}>{clock}</span>}
      <Button variant="tonal" status="primary" className={prefix + "__view-toggle mp-temporal-current__toggle"}
        icon={timeView ? <IconCalendar aria-hidden="true" /> : <IconClockCircle aria-hidden="true" />}
        aria-label={switchValue ? toggleLabel + " " + switchValue : toggleLabel}
        title={toggleLabel} aria-pressed={timeView} onClick={onToggle}>
        {switchValue || toggleLabel}
      </Button>
    </div>}
  </div>;
}
