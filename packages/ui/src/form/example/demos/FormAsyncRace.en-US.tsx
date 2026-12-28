import { useEffect, useId, useMemo, useRef, useState, type CSSProperties } from "react";
import type { FormInstance, FormRule } from "@maple-design/ui-react/form";

interface ValidationRequest {
  value: unknown;
  resolve: (error?: string) => void;
}

const outputStyle: CSSProperties = {
  boxSizing: "border-box",
  width: "100%",
  maxHeight: 240,
  margin: 0,
  padding: 12,
  overflow: "auto",
  whiteSpace: "pre-wrap",
  overflowWrap: "anywhere",
  borderRadius: 6,
  background: "var(--mp-sys-color-surface-muted)",
  color: "var(--mp-sys-color-content-secondary)",
  fontSize: 12,
  lineHeight: 1.6,
};

export default function FormAsyncRace() {
  const inputId = useId();
  const form = useRef<FormInstance>(null);
  const requests = useRef<ValidationRequest[]>([]);
  const lastRun = useRef(0);
  const [model, setModel] = useState({ name: "" });
  const [pending, setPending] = useState(0);
  const [disabled, setDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const [mounted, setMounted] = useState(true);
  const [checked, setChecked] = useState("");
  const [result, setResult] = useState("Not checked");

  const rule = useMemo<FormRule>(() => value => new Promise<true | string>(resolve => {
    requests.current.push({ value, resolve: error => resolve(error ?? true) });
    setPending(requests.current.length);
  }), []);

  useEffect(() => () => {
    lastRun.current++;
    requests.current.splice(0).forEach(request => request.resolve());
  }, []);

  async function validate(all: boolean) {
    const instance = form.current;
    if (!instance) return;
    const run = ++lastRun.current;
    setChecked(model.name);
    setResult("Checking");
    const errors = await (all ? instance.validate() : instance.validateField("name"));
    if (run === lastRun.current) setResult(errors ? "Failed" : "Passed");
  }

  function complete(newest: boolean) {
    const request = newest ? requests.current.pop() : requests.current.shift();
    if (!request) return;
    setPending(requests.current.length);
    request.resolve(request.value === "admin" ? undefined : "Username must be admin");
  }

  return (
    <section aria-label="Asynchronous validation response order">
      <p>This local rule only accepts admin. Start two checks with different names, then return the newer result first.</p>
      <MpForm ref={form} model={model} layout="vertical" editMode="direct" disabled={disabled} readOnly={readOnly}
        onModelChange={next => setModel({ name: String(next.name ?? "") })}>
        {mounted && <MpForm.Item field="name" label="Username" htmlFor={inputId} rules={rule} validateTrigger={[]} feedback>
          <MpInput id={inputId} value={model.name} placeholder="Enter admin"
            onValueChange={name => setModel({ name: name ?? "" })}/>
        </MpForm.Item>}
      </MpForm>
      <MpSpace wrap style={{ marginBlockEnd: 12 }}>
        <MpCheckbox checked={disabled} editMode="direct" onValueChange={v => setDisabled(v === true)}>Disable form</MpCheckbox>
        <MpCheckbox checked={readOnly} editMode="direct" onValueChange={v => setReadOnly(v === true)}>Make form read-only</MpCheckbox>
        <MpCheckbox checked={mounted} editMode="direct" onValueChange={v => setMounted(v === true)}>Mount username field</MpCheckbox>
      </MpSpace>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        <MpButton disabled={!mounted} onClick={() => void validate(false)}>Validate username</MpButton>
        <MpButton disabled={!mounted} onClick={() => void validate(true)}>Validate form</MpButton>
        <MpButton disabled={!pending} onClick={() => complete(false)}>Return oldest result</MpButton>
        <MpButton disabled={!pending} onClick={() => complete(true)}>Return newest result</MpButton>
        <MpButton disabled={!mounted} onClick={() => {
          lastRun.current++;
          form.current?.setFields({ name: { status: "danger", message: "Server rejected this username" } });
          setResult("Server error set");
        }}>Set server error</MpButton>
        <MpButton onClick={() => {
          lastRun.current++;
          form.current?.clearValidate();
          setResult("Validation cleared");
        }}>Clear validation</MpButton>
        <MpButton onClick={() => {
          lastRun.current++;
          form.current?.resetFields();
          setChecked("");
          setResult("Form reset");
        }}>Reset form</MpButton>
      </div>
      <p role="status">Validation {result} · Pending checks {pending}</p>
      <p>Last checked {checked || "(empty)"}</p>
      <pre style={outputStyle}>{JSON.stringify(model, null, 2)}</pre>
    </section>
  );
}
