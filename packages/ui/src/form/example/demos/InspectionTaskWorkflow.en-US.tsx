import { useEffect, useRef, useState } from "react";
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

  useEffect(() => () => {
    if (timer.current === undefined) return;
    clearTimeout(timer.current);
    timer.current = undefined;
    setBusy(false);
  }, []);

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
    <section aria-label="Inspection workflow" style={{ display: "grid", gap: 12 }}>
      <ol style={{ display: "flex", flexWrap: "wrap", gap: "6px 24px" }}>
        <li aria-current={stage === "edit" ? "step" : undefined}>Input and validation</li>
        <li aria-current={stage === "review" ? "step" : undefined}>Review and submit</li>
        <li aria-current={stage === "saved" ? "step" : undefined}>Submitted record</li>
      </ol>
      {stage === "edit" && (
        <MpForm aria-label="Inspection task" ref={form} layout="vertical" model={task}
          onSubmitFailed={() => setMessage("Complete the required fields before submitting.")}
          onSubmitSuccess={() => { setRetry(false); setStage("review"); setMessage("Review the task before saving."); }}>
          <MpForm.Item field="title" label="Task name" rules={titleRule} feedback>
            <MpInput editMode="direct" value={task.title}
              onValueChange={title => setTask(previous => ({ ...previous, title: title ?? "" }))} />
          </MpForm.Item>
          <MpForm.Item field="department" label="Responsible department">
            <MpSelect editMode="popup" options={departments} value={task.department}
              onValueChange={department => {
                if (typeof department === "string") setTask(previous => ({ ...previous, department }));
              }} />
          </MpForm.Item>
          <MpForm.Item field="priority" label="Task priority">
            <MpSelect editMode="popup" options={priorities} value={task.priority}
              onValueChange={priority => {
                if (typeof priority === "string") setTask(previous => ({ ...previous, priority }));
              }} />
          </MpForm.Item>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <MpButton htmlType="submit" status="primary">Validate and preview</MpButton>
            <MpButton onClick={fill}>Fill with sample data</MpButton>
          </div>
        </MpForm>
      )}
      {stage === "review" && (
        <section aria-label="Confirm inspection task">
          <h4>Confirm inspection task</h4>
          <dl>
            <dt>Task name</dt><dd>{task.title}</dd>
            <dt>Responsible department</dt><dd>{departments.find(option => option.value === task.department)?.label}</dd>
            <dt>Task priority</dt><dd>{priorities.find(option => option.value === task.priority)?.label}</dd>
          </dl>
          <MpCheckbox checked={failNext} disabled={busy} onValueChange={value => setFailNext(value === true)}>
            Simulate the next save failing
          </MpCheckbox>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <MpButton status="primary" loading={busy} disabled={busy} onClick={save}>
              {retry ? "Retry submission" : "Confirm submission"}
            </MpButton>
            <MpButton disabled={busy} onClick={() => { setStage("edit"); setMessage(""); }}>Back to editing</MpButton>
          </div>
        </section>
      )}
      {stage === "saved" && <div>
        <h4>Task created</h4>
        <p>{saved?.title}</p>
        <MpButton onClick={() => { setStage("edit"); setMessage(""); }}>Continue editing</MpButton>
      </div>}
      <p role="status">{busy ? "Saving locally…" : message}</p>
      <details>
        <summary>View submitted record</summary>
        <pre style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>
          {saved ? JSON.stringify(saved, null, 2) : "No record has been submitted."}
        </pre>
      </details>
      <div><MpButton onClick={reset}>Reset workflow</MpButton></div>
    </section>
  );
}
