import { useState } from "react";
import type { SelectProps } from "@maple-design/ui-react/select";
const options = [
  { value: "hangzhou", label: "Hangzhou" },
  { value: "shanghai", label: "Shanghai" },
  { value: "beijing", label: "Beijing (disabled)", disabled: true },
];
type Field = { value: SelectProps["value"]; count: number; log: string[] };
function emptyField(): Field {
  return { value: "", count: 0, log: [] };
}
function show(value: unknown) {
  return value === undefined ? "undefined" : JSON.stringify(value);
}
export default function SelectSelectionDataFlow() {
  const [autoFirst, setAutoFirst] = useState(true);
  const [generation, setGeneration] = useState(0);
  const [inline, setInline] = useState(emptyField);
  const [panel, setPanel] = useState(emptyField);
  function reset() {
    setGeneration((n) => n + 1);
    setInline(emptyField());
    setPanel(emptyField());
  }
  function record(
    kind: "inline" | "panel",
    event: "open-change" | "change",
    next: SelectProps["value"] | boolean,
  ) {
    const update = kind === "inline" ? setInline : setPanel;
    update((field) => {
      const changed = event === "change" && typeof next !== "boolean";
      return {
        value: changed ? next : field.value,
        count: field.count + (changed ? 1 : 0),
        log: [event + "(" + show(next) + ")", ...field.log].slice(0, 8),
      };
    });
  }
  return (
    <div style={{ display: "grid", gap: 12, minWidth: 0 }}>
      <MpCheckbox
        checked={autoFirst}
        onChange={(next) => {
          setAutoFirst(next === true);
          reset();
        }}
        editMode="direct"
      >
        defaultActiveFirstOption = {String(autoFirst)}
      </MpCheckbox>
      <MpButton onClick={reset}>Reset both forms and logs</MpButton>
      <p style={{ margin: 0 }}>
        {" "}
        Each field starts empty. Open it and inspect the highlighted candidate:
        highlighting does not select a city. Change the switch to remount both
        fields.{" "}
      </p>
      <section style={{ display: "grid", gap: 8, minWidth: 0 }}>
        <h4 style={{ margin: 0 }}>inline · Selection commits immediately</h4>
        <MpFormItem layout="vertical" hideLabel>
          <MpSelect
            value={inline.value}
            editMode="direct"
            options={options}
            defaultActiveFirstOption={autoFirst}
            placeholder="Choose a city"
            onChange={(next) => record("inline", "change", next)}
            onOpenChange={(next) => record("inline", "open-change", next)}
            key={generation}
            aria-label="Choose a city"
            footer={
              <p style={{ margin: 0, padding: 8 }}>
                form.city = {show(inline.value)} · onChange ×{" "}
                {inline.count}
              </p>
            }
          />
        </MpFormItem>
        <p style={{ margin: 0 }}>
          {" "}
          Move with arrow keys, then press Enter, or click a city. Closing
          without selecting leaves the form unchanged.{" "}
        </p>
        <p role="status" style={{ margin: 0 }}>
          {" "}
          form.city ={" "}
          <code style={{ overflowWrap: "anywhere" }}>
            {show(inline.value)}
          </code>{" "}
          · onChange × {inline.count}
        </p>
        {inline.log.length > 0 && (
          <ol aria-live="polite">
            {inline.log.map((entry, index) => (
              <li key={index}>
                <code style={{ overflowWrap: "anywhere" }}>{entry}</code>
              </li>
            ))}
          </ol>
        )}
        {inline.log.length === 0 && (
          <p style={{ margin: 0 }}>No component events yet.</p>
        )}
      </section>
      <section style={{ display: "grid", gap: 8, minWidth: 0 }}>
        <h4 style={{ margin: 0 }}>popup · Confirm commits the draft</h4>
        <MpFormItem layout="vertical" hideLabel>
          <MpSelect
            value={panel.value}
            editMode="popup"
            needConfirm
            options={options}
            defaultActiveFirstOption={autoFirst}
            placeholder="Choose a city, then confirm"
            onChange={(next) => record("panel", "change", next)}
            onOpenChange={(next) => record("panel", "open-change", next)}
            key={generation}
            aria-label="Choose a city, then confirm"
            footer={
              <p style={{ margin: 0, padding: 8 }}>
                {" "}
                Committed form value: {show(panel.value)} · onChange ×{" "}
                {panel.count}
              </p>
            }
          />
        </MpFormItem>
        <p style={{ margin: 0 }}>
          {" "}
          Choose a city in the editor: the selection mark is a draft. Confirm
          saves it; cancel or Escape discards it. Highlighting a candidate alone
          is not a draft selection.{" "}
        </p>
        <p role="status" style={{ margin: 0 }}>
          {" "}
          form.panelCity ={" "}
          <code style={{ overflowWrap: "anywhere" }}>
            {show(panel.value)}
          </code>{" "}
          · onChange × {panel.count}
        </p>
        {panel.log.length > 0 && (
          <ol aria-live="polite">
            {panel.log.map((entry, index) => (
              <li key={index}>
                <code style={{ overflowWrap: "anywhere" }}>{entry}</code>
              </li>
            ))}
          </ol>
        )}
        {panel.log.length === 0 && (
          <p style={{ margin: 0 }}>No component events yet.</p>
        )}
      </section>
      <p style={{ margin: 0 }}>
        {" "}
        Logs are newest first. open-change only changes panel visibility;
        onChange is the event that writes the form value.{" "}
      </p>
    </div>
  );
}
