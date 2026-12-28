import { useEffect, useId, useMemo, useRef, useState, type CSSProperties } from "react";
import type { FormInstance, FormRule } from "@maple-design/ui-react/form";

const outputStyle: CSSProperties = {
  boxSizing: "border-box",
  width: "100%",
  margin: "8px 0 0",
  padding: 12,
  whiteSpace: "pre-wrap",
  overflowWrap: "anywhere",
  borderRadius: 6,
  background: "var(--mp-sys-color-surface-muted)",
  color: "var(--mp-sys-color-content-secondary)",
  fontSize: 12,
  lineHeight: 1.6,
};

const sourceRules: FormRule[] = [(value) => Boolean(value) || "Enter the source code"];

export default function FormCrossField() {
  const formRef = useRef<FormInstance>(null);
  const id = useId();
  const [model, setModel] = useState({ source: "", confirmation: "" });
  const sourceRef = useRef(model.source);
  const [result, setResult] = useState("Not submitted");
  const [submissions, setSubmissions] = useState(0);
  const [snapshot, setSnapshot] = useState("");
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(paused);
  useEffect(() => {
    sourceRef.current = model.source;
  }, [model.source]);
  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);
  const pendingRef = useRef<(() => void)[]>([]);
  const [pendingCount, setPendingCount] = useState(0);
  const epochRef = useRef(0);

  function cleanup() {
    epochRef.current++;
    const tasks = pendingRef.current.splice(0);
    setPendingCount(0);
    tasks.forEach((resolve) => resolve());
  }

  useEffect(() => () => cleanup(), []);

  function complete() {
    const resolve = pendingRef.current.shift();
    setPendingCount(pendingRef.current.length);
    resolve?.();
  }

  const confirmationRules = useMemo<FormRule[]>(
    () => [
      async (value) => {
        if (pausedRef.current) {
          await new Promise<void>((resolve) => {
            pendingRef.current.push(resolve);
            setPendingCount(pendingRef.current.length);
          });
        }
        return (Boolean(value) && value === sourceRef.current) || "Confirmation must match the nonempty source code";
      },
    ],
    [],
  );

  async function validateConfirmation() {
    const current = ++epochRef.current;
    const errors = await formRef.current?.validateField("confirmation");
    if (current === epochRef.current) {
      setResult(errors ? "Confirmation invalid" : "Confirmation valid");
    }
  }

  return (
    <section>
      <p>Local synthetic codes only. Confirmation compares against the current source code; editing source does not automatically revalidate confirmation.</p>
      <MpForm
        ref={formRef}
        editMode="direct"
        model={model}
        onModelChange={(next) =>
          setModel({
            source: String(next.source ?? ""),
            confirmation: String(next.confirmation ?? ""),
          })
        }
        onSubmit={({ errors, values }) => {
          setSubmissions((prev) => prev + 1);
          setResult(errors ? "Invalid" : "Valid");
          setSnapshot(JSON.stringify(values));
        }}
        onReset={() => {
          cleanup();
          setResult("Reset");
          setSnapshot("");
        }}
      >
        <MpFormItem
          field="source"
          label="Source code"
          htmlFor={`${id}-source`}
          rules={sourceRules}
          validateTrigger={[]}
          feedback
        >
          <MpInput
            id={`${id}-source`}
            value={model.source}
            editMode="direct"
            onValueChange={(v) => setModel((prev) => ({ ...prev, source: v ?? "" }))}
          />
        </MpFormItem>
        <MpFormItem
          field="confirmation"
          label="Confirmation"
          htmlFor={`${id}-confirmation`}
          rules={confirmationRules}
          validateTrigger={[]}
          feedback
        >
          <MpInput
            id={`${id}-confirmation`}
            value={model.confirmation}
            editMode="direct"
            onValueChange={(v) => setModel((prev) => ({ ...prev, confirmation: v ?? "" }))}
          />
        </MpFormItem>
        <MpSpace wrap>
          <MpButton htmlType="submit">Submit code</MpButton>
          <MpButton onClick={() => void validateConfirmation()}>Validate confirmation only</MpButton>
          <MpButton htmlType="reset">Reset code</MpButton>
        </MpSpace>
      </MpForm>
      <p role="status">
        Result: {result}; Submissions: {submissions}
      </p>
      <MpSpace wrap align="center">
        <MpCheckbox checked={paused} onValueChange={(next) => setPaused(next === true)}>
          Pause cross-field validation
        </MpCheckbox>
        <MpButton htmlType="button" disabled={!pendingCount} onClick={complete}>
          Resolve cross-field result
        </MpButton>
      </MpSpace>
      <p>Pending: {pendingCount}</p>
      <pre style={outputStyle}>Model: {JSON.stringify(model)}</pre>
      <pre style={outputStyle}>Last submitted: {snapshot || "-"}</pre>
    </section>
  );
}
