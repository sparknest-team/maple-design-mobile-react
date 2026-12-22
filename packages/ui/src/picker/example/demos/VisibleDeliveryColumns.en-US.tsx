import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

const columns = [
  [{ text: "Monday", value: "mon" }, { text: "Tuesday", value: "tue" }],
  [{ text: "Morning", value: "am" }, { text: "Afternoon", value: "pm" }],
  [{ text: "Home delivery", value: "home" }, { text: "Store pickup", value: "pickup" }],
];
const initial = ["mon", "pm", "home"];

export default function VisibleDeliveryColumns() {
  const [count, setCount] = useState(3);
  const [compact, setCompact] = useState(false);
  const [changes, setChanges] = useState(0);
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div>
        <MpSpace wrap align="center">
          <MpRadio.Group
            variant="enclosed"
            size="sm"
            aria-label="Visible columns"
            value={count}
            options={[
              { label: "1", value: 1 },
              { label: "2", value: 2 },
              { label: "3", value: 3 },
            ]}
            onValueChange={next => {
              if (typeof next === "number") setCount(next);
            }}
          />
          <MpCheckbox checked={compact} onValueChange={next => setCompact(next === true)}>
            Compact rows
          </MpCheckbox>
        </MpSpace>
        <MpPicker columns={columns} value={initial} columnsCount={count} optionHeight={compact ? 32 : 44}
          optionCount={compact ? 4 : 6} title="Schedule delivery"
          columnLabels={["Weekday", "Time slot", "Method"]}
          onValueChange={() => setChanges(count => count + 1)} />
        <output aria-live="polite">Selection updates: {changes}</output>
      </div>
    </MpLocaleProvider>
  );
}
