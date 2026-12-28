import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { FormInstance, FormRules } from "@maple-design/ui-react/form";

type SaveScenario = "success" | "failure" | "reset" | "disabled" | "readonly";

const choices = [
  { value: "dev", label: "Engineering" },
  { value: "design", label: "Design" },
];

const scenarios = [
  { value: "success", label: "Saved" },
  { value: "failure", label: "Save failed. Draft retained." },
  { value: "reset", label: "Reset form while waiting" },
  { value: "disabled", label: "Disable while waiting" },
  { value: "readonly", label: "Make read-only while waiting" },
];

const rules: FormRules = { title: [(value) => Boolean(value) || "Name is required"] };

const outputStyle: CSSProperties = {
  boxSizing: "border-box",
  width: "100%",
  margin: 0,
  padding: 12,
  whiteSpace: "pre-wrap",
  overflowWrap: "anywhere",
  borderRadius: 6,
  background: "var(--mp-sys-color-surface-muted)",
  color: "var(--mp-sys-color-content-secondary)",
  fontSize: 12,
  lineHeight: 1.6,
};

export default function FormPresentationState() {
  const formRef = useRef<FormInstance>(null);
  const [disabled, setDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const [model, setModel] = useState({ title: "Original name", note: "Original notes", department: "dev" });
  const [scenario, setScenario] = useState<SaveScenario>("success");
  const scenarioRef = useRef(scenario);
  useEffect(() => {
    scenarioRef.current = scenario;
  }, [scenario]);
  const pendingRef = useRef<{ finish: (error: boolean, aborted?: boolean) => void } | undefined>(undefined);
  const [result, setResult] = useState("Not saved yet");

  useEffect(() => () => pendingRef.current?.finish(false, true), []);

  function save(_payload: unknown, _done: (allowed?: boolean) => void, { signal }: { signal: AbortSignal }) {
    return new Promise<boolean | undefined>((resolve, reject) => {
      let timerId: ReturnType<typeof setTimeout> | undefined;
      let settled = false;
      const task = {
        finish(error: boolean, aborted = false) {
          if (settled) return;
          settled = true;
          if (timerId !== undefined) clearTimeout(timerId);
          signal.removeEventListener("abort", abort);
          if (pendingRef.current === task) pendingRef.current = undefined;
          setResult(
            aborted
              ? "Save canceled. The previous result will be discarded."
              : error
                ? "Save failed. Draft retained."
                : "Saved",
          );
          if (error) {
            reject(new Error("Simulated save failed. Try again."));
          } else {
            resolve(aborted ? false : undefined);
          }
        },
      };
      const abort = () => task.finish(false, true);
      if (signal.aborted) {
        abort();
        return;
      }
      signal.addEventListener("abort", abort, { once: true });
      pendingRef.current = task;
      setResult("Simulating save (1.2 seconds)");
      timerId = setTimeout(() => {
        const currentScenario = scenarioRef.current;
        if (currentScenario === "reset") {
          formRef.current?.resetFields();
        } else if (currentScenario === "disabled") {
          setDisabled(true);
        } else if (currentScenario === "readonly") {
          setReadOnly(true);
        } else {
          task.finish(currentScenario === "failure");
        }
      }, 1200);
    });
  }

  return (
    <MpSpace direction="column" align="stretch" size={16}>
      <MpFormItem layout="vertical" size="sm" label="Asynchronous save">
        <MpRadioGroup
          value={scenario}
          aria-label="Asynchronous save"
          options={scenarios}
          variant="enclosed"
          size="sm"
          editMode="direct"
          onValueChange={(v) => {
            if (v === "success" || v === "failure" || v === "reset" || v === "disabled" || v === "readonly") {
              setScenario(v);
            }
          }}
        />
      </MpFormItem>
      <MpCheckbox checked={disabled} editMode="direct" onValueChange={(v) => setDisabled(v === true)}>
        Disabled example
      </MpCheckbox>
      <MpCheckbox checked={readOnly} editMode="direct" onValueChange={(v) => setReadOnly(v === true)}>
        Read-only example
      </MpCheckbox>
      <p style={{ margin: 0 }}>
        Edit the name, notes or department, then save to simulate a delay of 1.2 seconds. Choose a save result or disable, lock or reset the form while waiting to see whether the draft is submitted.
      </p>
      <MpForm
        ref={formRef}
        model={model}
        editMode="popup"
        disabled={disabled}
        readOnly={readOnly}
        rules={rules}
        onModelChange={(next) =>
          setModel({
            title: String(next.title ?? ""),
            note: String(next.note ?? ""),
            department: String(next.department ?? ""),
          })
        }
      >
        <MpFormItem field="title" label="Transaction name">
          <MpInput
            value={model.title}
            beforeCommit={save}
            onValueChange={(v) => setModel((prev) => ({ ...prev, title: v ?? "" }))}
          />
        </MpFormItem>
        <MpFormItem field="note" label="Transaction notes">
          <MpTextarea
            value={model.note}
            beforeCommit={save}
            onValueChange={(v) => setModel((prev) => ({ ...prev, note: v ?? "" }))}
          />
        </MpFormItem>
        <MpFormItem field="department" label="Transaction department">
          <MpSelect
            value={model.department}
            options={choices}
            filterable
            beforeCommit={save}
            onValueChange={(v) =>
              setModel((prev) => ({ ...prev, department: typeof v === "string" ? v : "" }))
            }
          />
        </MpFormItem>
      </MpForm>
      <MpSpace>
        <MpButton onClick={() => formRef.current?.resetFields()}>Reset state example</MpButton>
      </MpSpace>
      <p role="status" aria-label="Save status" style={{ margin: 0 }}>
        {result}
      </p>
      <pre aria-label="Current transaction model" style={outputStyle}>
        {JSON.stringify(model)}
      </pre>
    </MpSpace>
  );
}
