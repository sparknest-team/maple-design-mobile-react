import { useState } from "react";

export default function DateCurrentRange() {
  const [today] = useState(() => new globalThis.Date());
  const [selected, setSelected] = useState(() => {
    const yesterday = new globalThis.Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    return yesterday;
  });
  const [showCurrent, setShowCurrent] = useState(true);
  const [showNow, setShowNow] = useState(true);
  const [draft, setDraft] = useState(["2026-12-02 09:00", "2026-12-05 18:00"]);
  const [saved, setSaved] = useState(draft);

  return <section aria-label="Current date and range selection">
    <section aria-label="Current day marker">
      <label>
        <input type="checkbox" checked={showCurrent} onChange={event => setShowCurrent(event.currentTarget.checked)} />
        Highlight today
      </label>{" "}
      <label>
        <input type="checkbox" checked={showNow} onChange={event => setShowNow(event.currentTarget.checked)} />
        Show Now button
      </label>
      <MpDatePicker value={selected} defaultPickerValue={today} valueFormat="Date"
        showCurrent={showCurrent} showNowButton={showNow} disableConfirm={false} presentation="calendar"
        onValueChange={value => { if (value instanceof globalThis.Date) setSelected(value); }} />
      <output aria-label="Saved date">{selected.toLocaleDateString("en-US")}</output>
    </section>
    <section aria-label="Range draft">
      <p>Switch endpoints to edit them independently. A reversed range disables confirmation.</p>
      <MpDateRangePicker value={saved} showTime rangeGrouping="endpoint" presentation="calendarPicker" timeFields={["hour", "minute"]}
        format="YYYY-MM-DD HH:mm" valueFormat="YYYY-MM-DD HH:mm" disableConfirm={false}
        onSelect={value => { if (Array.isArray(value)) setDraft(value.map(part => String(part ?? "—"))); }}
        onValueChange={value => {
          if (Array.isArray(value) && value.every((part): part is string => typeof part === "string")) setSaved(value);
        }} />
      <p>Draft <output aria-label="Draft date range">{draft.join(" – ")}</output></p>
      <p>Saved <output aria-label="Saved date range">{saved.join(" – ")}</output></p>
    </section>
  </section>;
}
