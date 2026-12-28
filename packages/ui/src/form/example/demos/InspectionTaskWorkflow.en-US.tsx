import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { FormInstance } from "@maple-design/ui-react/form";

const emptyTask = () => ({ title: "", department: "ops", priority: "normal" });
const departments = [
  { value: "ops", label: "Operations" },
  { value: "engineering", label: "Engineering" },
  { value: "design", label: "Design" },
];
const priorities = [
  { value: "normal", label: "Normal" },
  { value: "urgent", label: "Urgent" },
];
const titleRule = (value: unknown) => (typeof value === "string" && !!value.trim()) || "Enter a task name.";

const stepBaseStyle: CSSProperties = {
  padding: "8px 12px",
  borderRadius: 8,
  background: "var(--mp-sys-color-surface-muted)",
};

const activeStepStyle: CSSProperties = {
  ...stepBaseStyle,
  color: "var(--mp-sys-color-content-brand)",
  fontWeight: 700,
};

export default function InspectionTaskWorkflow() {
  const [task, setTask] = useState(emptyTask);
  const [saved, setSaved] = useState<ReturnType<typeof emptyTask>>();
  const [stage, setStage] = useState<"edit" | "review" | "saved">("edit");
  const [message, setMessage] = useState("Fill in the task name to preview the submission.");
  const [busy, setBusy] = useState(false);
  const [failNext, setFailNext] = useState(false);
  const [retry, setRetry] = useState(false);
  const form = useRef<FormInstance>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(
    () => () => {
      if (timer.current === undefined) return;
      clearTimeout(timer.current);
      timer.current = undefined;
      setBusy(false);
    },
    [],
  );

  function fill() {
    setTask({ title: "Inspect showroom equipment", department: "ops", priority: "urgent" });
    form.current?.clearValidate();
    setMessage("");
  }

  function save() {
    if (timer.current !== undefined) return;
    const record = { ...task };
    const shouldFail = failNext;
    setFailNext(false);
    setBusy(true);
    timer.current = setTimeout(() => {
      timer.current = undefined;
      setBusy(false);
      if (shouldFail) {
        setRetry(true);
        setMessage("Could not save. Your draft is still available.");
        return;
      }
      setRetry(false);
      setSaved(record);
      setStage("saved");
      setMessage("Task record created.");
    }, 500);
  }

  function reset() {
    clearTimeout(timer.current);
    timer.current = undefined;
    setTask(emptyTask());
    setSaved(undefined);
    setStage("edit");
    setBusy(false);
    setFailNext(false);
    setRetry(false);
    setMessage("The workflow has been reset.");
    form.current?.clearValidate();
  }

  return (
    <section aria-label="Inspection workflow" style={{ display: "grid", gap: 12, width: "100%", minWidth: 0 }}>
      <ol style={{ display: "flex", flexWrap: "wrap", gap: 12, listStyle: "none", padding: 0, margin: 0 }}>
        <li aria-current={stage === "edit" ? "step" : undefined} style={stage === "edit" ? activeStepStyle : stepBaseStyle}>
          Input and validation
        </li>
        <li aria-current={stage === "review" ? "step" : undefined} style={stage === "review" ? activeStepStyle : stepBaseStyle}>
          Review and submit
        </li>
        <li aria-current={stage === "saved" ? "step" : undefined} style={stage === "saved" ? activeStepStyle : stepBaseStyle}>
          Submitted record
        </li>
      </ol>
      {stage === "edit" && (
        <MpForm
          aria-label="Inspection task"
          ref={form}
          layout="vertical"
          model={task}
          onSubmitFailed={() => setMessage("Complete the required fields before submitting.")}
          onSubmitSuccess={() => {
            setRetry(false);
            setStage("review");
            setMessage("Review the task before saving.");
          }}
        >
          <MpForm.Item field="title" label="Task name" rules={titleRule} feedback>
            <MpInput
              editMode="direct"
              value={task.title}
              onValueChange={(title) => setTask((previous) => ({ ...previous, title: title ?? "" }))}
            />
          </MpForm.Item>
          <MpForm.Item field="department" label="Responsible department">
            <MpSelect
              editMode="popup"
              options={departments}
              value={task.department}
              onValueChange={(department) => {
                if (typeof department === "string") setTask((previous) => ({ ...previous, department }));
              }}
            />
          </MpForm.Item>
          <MpForm.Item field="priority" label="Task priority">
            <MpSelect
              editMode="popup"
              options={priorities}
              value={task.priority}
              onValueChange={(priority) => {
                if (typeof priority === "string") setTask((previous) => ({ ...previous, priority }));
              }}
            />
          </MpForm.Item>
          <MpSpace wrap>
            <MpButton htmlType="submit" status="primary">
              Validate and preview
            </MpButton>
            <MpButton onClick={fill}>Fill with sample data</MpButton>
          </MpSpace>
        </MpForm>
      )}
      {stage === "review" && (
        <section aria-label="Confirm inspection task" style={{ display: "grid", gap: 12 }}>
          <h4 style={{ margin: 0 }}>Confirm inspection task</h4>
          <dl style={{ display: "grid", gridTemplateColumns: "160px 1fr", gap: 8, margin: 0 }}>
            <dt>Task name</dt>
            <dd style={{ margin: 0, overflowWrap: "anywhere" }}>{task.title}</dd>
            <dt>Responsible department</dt>
            <dd style={{ margin: 0, overflowWrap: "anywhere" }}>
              {departments.find((option) => option.value === task.department)?.label}
            </dd>
            <dt>Task priority</dt>
            <dd style={{ margin: 0, overflowWrap: "anywhere" }}>
              {priorities.find((option) => option.value === task.priority)?.label}
            </dd>
          </dl>
          <MpCheckbox checked={failNext} disabled={busy} onValueChange={(value) => setFailNext(value === true)}>
            Simulate the next save failing
          </MpCheckbox>
          <MpSpace wrap>
            <MpButton status="primary" loading={busy} disabled={busy} onClick={save}>
              {retry ? "Retry submission" : "Confirm submission"}
            </MpButton>
            <MpButton
              disabled={busy}
              onClick={() => {
                setStage("edit");
                setMessage("");
              }}
            >
              Back to editing
            </MpButton>
          </MpSpace>
        </section>
      )}
      {stage === "saved" && (
        <div style={{ display: "grid", gap: 8, justifyItems: "start" }}>
          <h4 style={{ margin: 0 }}>Task created</h4>
          <p style={{ margin: 0 }}>{saved?.title}</p>
          <MpButton
            onClick={() => {
              setStage("edit");
              setMessage("");
            }}
          >
            Continue editing
          </MpButton>
        </div>
      )}
      <p role="status" style={{ margin: 0 }}>
        {busy ? "Saving locally..." : message}
      </p>
      <MpCollapse defaultValue={["records"]}>
        <MpCollapseItem name="records" title="View submitted record">
          <pre style={{ margin: 0, whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>
            {saved ? JSON.stringify(saved, null, 2) : "No record has been submitted."}
          </pre>
        </MpCollapseItem>
      </MpCollapse>
      <div>
        <MpButton onClick={reset}>Reset workflow</MpButton>
      </div>
    </section>
  );
}
