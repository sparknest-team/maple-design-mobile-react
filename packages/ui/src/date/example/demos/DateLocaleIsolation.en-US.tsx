import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateLocaleIsolation() {
  const [monthModel, setMonthModel] = useState<CalendarSelection>("2025 January 15");
  const [numericModel, setNumericModel] = useState<CalendarSelection>("2025-01-15");

  return (
    <div>
      <p>
        Switch the language in the header. Display and typed text follow the UI language; the model protocol stays stable.
      </p>
      <MpDate
        aria-label="Month-name model"
        value={monthModel}
        onValueChange={setMonthModel}
        valueFormat="YYYY MMMM DD"
        format="YYYY MMMM DD"
      />
      <p>Month-name model (stable English protocol): {String(monthModel ?? "")}</p>
      <MpDate
        aria-label="Numeric model"
        value={numericModel}
        onValueChange={setNumericModel}
        format="YYYY MMMM DD"
      />
      <p>Numeric model: {String(numericModel ?? "")}</p>
    </div>
  );
}
