import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

const monthDayFields = ["month", "day"] as const;

export default function DateRangeStringModels() {
  const [date, setDate] = useState<string | undefined>(JSON.stringify("2026-09-10"));
  const [month, setMonth] = useState<string | undefined>(JSON.stringify("2026-09"));
  const [fullDate, setFullDate] = useState<string | undefined>(JSON.stringify("2024-02-28"));
  const [fullRange, setFullRange] = useState<string | undefined>(JSON.stringify(["2024-02-28", "2024-03-01"]));
  const [monthDayRange, setMonthDayRange] = useState<string | undefined>(JSON.stringify(["09-10", "10-10"]));

  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <MpSpace direction="column">
        <MpDate aria-label="Date string" editMode="direct" defaultValue="2026-09-10"
          format="YYYY-MM-DD" valueFormat="YYYY-MM-DD" onValueChange={value => setDate(JSON.stringify(value))} />
        <output aria-label="Saved date">{date}</output>
        <MpDate aria-label="Month string" editMode="direct" type="month" defaultValue="2026-09"
          format="YYYY-MM" valueFormat="YYYY-MM" onValueChange={value => setMonth(JSON.stringify(value))} />
        <output aria-label="Saved month">{month}</output>
        <MpDate aria-label="Full date with year hidden" editMode="popup" interactiveMode="picker" dateFields={monthDayFields}
          defaultValue="2024-02-28" format="MM-DD" valueFormat="YYYY-MM-DD"
          onValueChange={value => setFullDate(JSON.stringify(value))} />
        <output aria-label="Saved full date">{fullDate}</output>
        <MpDateRange aria-label="Full range with years hidden" editMode="popup" interactiveMode="picker" rangeGrouping="endpoint"
          dateFields={monthDayFields} defaultValue={["2024-02-28", "2024-03-01"]} format="MM-DD" valueFormat="YYYY-MM-DD"
          onValueChange={value => setFullRange(JSON.stringify(value))} />
        <output aria-label="Saved full range">{fullRange}</output>
        <MpDateRange aria-label="Month/day range" editMode="direct" placeholder={["Start month and day", "End month and day"]}
          defaultValue={["09-10", "10-10"]} format="MM/DD" valueFormat="MM-DD"
          onValueChange={value => setMonthDayRange(JSON.stringify(value))} />
        <output aria-label="Saved month/day pair">{monthDayRange}</output>
      </MpSpace>
    </MpLocaleProvider>
  );
}
