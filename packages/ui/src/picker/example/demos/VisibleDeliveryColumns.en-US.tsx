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
        <label>
          Visible columns
          <select value={count} onChange={event => setCount(Number(event.target.value))}>
            <option value={1}>1</option><option value={2}>2</option><option value={3}>3</option>
          </select>
        </label>
        <label>
          <input type="checkbox" checked={compact} onChange={event => setCompact(event.target.checked)} />
          Compact rows
        </label>
        <MpPicker columns={columns} value={initial} columnsCount={count} optionHeight={compact ? 32 : 44}
          optionCount={compact ? 4 : 6} title="Schedule delivery"
          columnLabels={["Weekday", "Time slot", "Method"]}
          onValueChange={() => setChanges(count => count + 1)} />
        <output aria-live="polite">Selection updates: {changes}</output>
      </div>
    </MpLocaleProvider>
  );
}
