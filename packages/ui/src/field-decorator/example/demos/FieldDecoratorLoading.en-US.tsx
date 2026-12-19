import { useState } from "react";
import type { FieldDecoratorLoadingMode } from "@maple-design/ui-react/field-decorator";

const services = [{ label: "Store pickup", value: "pickup" }];

export default function SharedFieldLoading() {
  const [busy, setBusy] = useState(true);
  const [mode, setMode] = useState<FieldDecoratorLoadingMode>("line");
  const [text, setText] = useState("Keep this dispatch draft");
  const loading = {loading: busy, loadingMode: mode};
  return <div>
    <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
      <label><input type="checkbox" checked={busy} onChange={event => setBusy(event.target.checked)} /> Loading</label>
      <label>Loading style <select value={mode} onChange={event => setMode(event.target.value === "default" ? "default" : "line")}>
        <option value="line">Progress line</option>
        <option value="default">Indicator</option>
      </select></label>
    </div>
    <div style={{ display: "grid", maxWidth: 460, gap: 12, marginBlockStart: 12 }}>
      <MpInput {...loading} hint clearable placeholder="Dispatch draft"
        value={text} onValueChange={value => setText(value ?? "")}
        loadingIcon={<span aria-hidden="true">↻</span>} />
      <MpTextarea {...loading} hint editMode="direct" rows={2} placeholder="Multiline notes" />
      <MpSelect {...loading} editMode="direct" options={services} aria-label="Pickup method"
        placeholder="Pickup method" />
      <MpDate {...loading} editMode="direct" aria-label="Delivery date"
        placeholder="Delivery date" />
    </div>
  </div>;
}
