import { useState } from "react";
import type { FormRule } from "@maple-design/ui-react/form";

const storageKey = "maple-react-project-draft-en-US";
const projectsKey = "maple-react-projects-en-US";
const categories = { engineering: "Engineering", design: "Design", operations: "Operations", uncategorized: "Uncategorized" };
type Category = keyof typeof categories;
function isCategory(value: unknown): value is Category {
  return typeof value === "string" && Object.hasOwn(categories, value);
}
const emptyDraft = { category: "uncategorized" as Category, name: "", owner: "", plan: "", budget: "", startDate: "", dueDate: "" };
type Draft = typeof emptyDraft;
const steps = ["Project basics", "Plan and budget", "Review and submit", "Completed"];
const fields = {
  name: "Project name",
  owner: "Owner",
  plan: "Delivery plan",
  budget: "Budget",
};
const required: FormRule = value =>
  (typeof value === "string" && !!value.trim()) || "This field is required.";
const positiveBudget: FormRule = value =>
  (typeof value === "string" && /^\d+(?:\.\d{1,2})?$/.test(value.trim()) &&
    Number.isFinite(Number(value)) && Number(value) > 0) || "Enter an amount greater than zero with up to two decimal places.";
const actions = { display: "flex", gap: 8, flexWrap: "wrap" } as const;

function readDraft(): Draft | undefined {
  try {
    const saved = JSON.parse(sessionStorage.getItem(storageKey) ?? "null") as Partial<Draft> | null;
    if (saved && typeof saved.name === "string" && typeof saved.owner === "string" &&
      typeof saved.plan === "string" && typeof saved.budget === "string") {
      return { category: isCategory(saved.category) ? saved.category : emptyDraft.category, name: saved.name, owner: saved.owner, plan: saved.plan, budget: saved.budget,
        startDate: typeof saved.startDate === "string" ? saved.startDate : "",
        dueDate: typeof saved.dueDate === "string" ? saved.dueDate : "",
      };
    }
  } catch {
    // Start with an empty form when no draft can be read.
  }
}

export default function ProjectApplication({ resultHref }: { resultHref?: (id: string) => string } = {}) {
  const [stage, setStage] = useState(0);
  const [createdId, setCreatedId] = useState("");
  const [scheduleError, setScheduleError] = useState("");
  const [draft, setDraft] = useState(emptyDraft);
  const [saved, setSaved] = useState(readDraft);
  const [notice, setNotice] = useState("");
  const [failNext, setFailNext] = useState(false);
  const [submissionError, setSubmissionError] = useState("");
  const [detail, setDetail] = useState(false);

  function update(field: keyof typeof fields, value: string | null | undefined) {
    setDraft(current => ({ ...current, [field]: value ?? "" }));
  }

  function saveDraft() {
    try {
      sessionStorage.setItem(storageKey, JSON.stringify(draft));
      setSaved(draft);
      setNotice("Draft saved for this browser session.");
    } catch {
      setNotice("The draft could not be saved. Keep this page open.");
    }
  }

  function reset() {
    setDraft(emptyDraft);
    setStage(0);
    setCreatedId("");
    setScheduleError("");
    setFailNext(false);
    setSubmissionError("");
    setDetail(false);
    setNotice("The current form was cleared.");
  }

  function restoreDraft() {
    if (!saved) return;
    reset();
    setDraft(saved);
    setNotice("The saved draft was restored.");
  }

  function submit() {
    if (failNext) {
      setFailNext(false);
      setSubmissionError("Simulated submission failure. Your details are still here.");
      return;
    }
    try {
      const previous: unknown = JSON.parse(sessionStorage.getItem(projectsKey) ?? "[]");
      const projects = Array.isArray(previous) ? previous : [];
      const record = {
        id: crypto.randomUUID(),
        name: draft.name.trim(),
        owner: draft.owner.trim(),
        plan: draft.plan.trim(),
        budget: draft.budget.trim(),
        status: "active",
        archived: false,
        category: draft.category,
        startDate: draft.startDate,
        dueDate: draft.dueDate,
        activity: [{ action: "created", at: Date.now() }],
      };
      sessionStorage.setItem(projectsKey, JSON.stringify([...projects, record]));
      setCreatedId(record.id);
    } catch {
      setSubmissionError("The project was not saved. Check browser storage and retry.");
      return;
    }
    setSubmissionError("");
    try {
      sessionStorage.removeItem(storageKey);
    } catch {
      // The result remains available if the browser denies storage access.
    }
    setSaved(undefined);
    setStage(3);
    setNotice("");
  }

  const formFields = stage === 0 ? (["name", "owner"] as const) : (["plan", "budget"] as const);
  const summary = (
    <dl>
      <div><dt>Category</dt><dd>{categories[draft.category]}</dd></div>
      {draft.startDate && <div><dt>Start date</dt><dd><time dateTime={draft.startDate}>{draft.startDate}</time></dd></div>}
      {draft.dueDate && <div><dt>Due date</dt><dd><time dateTime={draft.dueDate}>{draft.dueDate}</time></dd></div>}
      {(Object.keys(fields) as (keyof typeof fields)[]).map(field => (
        <div key={field}><dt>{fields[field]}</dt><dd>{draft[field].trim()}</dd></div>
      ))}
    </dl>
  );

  return (
    <section style={{ display: "grid", gap: 16 }} aria-label={"Create a project application"}>
      <MpSteps modelValue={stage + 1} orientation="vertical" aria-label={"Application steps"}>
        {steps.map(step => <MpSteps.Step key={step} title={step} />)}
      </MpSteps>
      {stage < 3 && (
        <div style={actions}>
          <MpButton onClick={saveDraft}>{"Save draft"}</MpButton>
          <MpButton onClick={restoreDraft} disabled={!saved}>{"Restore draft"}</MpButton>
          <MpButton onClick={reset}>{"Clear current form"}</MpButton>
        </div>
      )}
      {notice && <p role="status">{notice}</p>}
      {stage < 2 && (
        <MpForm key={stage} model={draft} layout="vertical" editMode="direct"
          onSubmitSuccess={() => {
            if (stage === 1 && draft.startDate && draft.dueDate && draft.dueDate < draft.startDate) {
              setScheduleError("The due date must be on or after the start date.");
              return;
            }
            setScheduleError("");
            setStage(stage + 1);
            setNotice("");
          }}>
          {stage === 0 && <label>Category{" "}
            <select value={draft.category} onChange={event => {
              const category = event.target.value;
              if (isCategory(category)) setDraft(current => ({ ...current, category }));
            }}>
              {Object.entries(categories).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
            </select>
          </label>}
          {formFields.map(field => (
            <MpForm.Item key={field} field={field} label={fields[field]}
              rules={field === "budget" ? positiveBudget : required}>
              <MpInput aria-required value={draft[field]} inputMode={field === "budget" ? "decimal" : undefined}
                onValueChange={value => update(field, value)} />
            </MpForm.Item>
          ))}
          {stage === 1 && (["startDate", "dueDate"] as const).map(field => (
            <label key={field}>{field === "startDate" ? "Start date" : "Due date"}{" "}
              <input type="date" value={draft[field]} onChange={event => {
                const value = event.target.value;
                setDraft(current => ({ ...current, [field]: value }));
                setScheduleError("");
              }} />
            </label>
          ))}
          {stage === 1 && scheduleError && <p role="alert">{scheduleError}</p>}
          <div style={actions}>
            {stage === 1 && <MpButton onClick={() => setStage(0)}>{"Back"}</MpButton>}
            <MpButton htmlType="submit" status="primary">{stage === 0 ? "Next: plan and budget" : "Next: review and submit"}</MpButton>
          </div>
        </MpForm>
      )}
      {stage === 2 && (
        <section aria-label={"Review and submit"}>
          {summary}
          {submissionError && <p role="alert">{submissionError}</p>}
          <div style={actions}>
            <label><input type="checkbox" checked={failNext} onChange={event => setFailNext(event.target.checked)} /> {"Simulate a failed submission"}</label>
            <MpButton onClick={() => { setStage(1); setSubmissionError(""); }}>{"Back"}</MpButton>
            <MpButton status="primary" onClick={submit}>{submissionError ? "Retry submission" : "Submit application"}</MpButton>
          </div>
        </section>
      )}
      {stage === 3 && !detail && (
        <MpResult status="success" title={"Project created"} subtitle={draft.name.trim()}
          extra={<div style={actions}>
            <MpButton status="primary" onClick={() => setDetail(true)}>{"View project details"}</MpButton>
            {resultHref && createdId && <a data-docs-link href={resultHref(createdId)}>Open submission result</a>}
          </div>} />
      )}
      {stage === 3 && detail && (
        <section aria-label={"Project details"}>
          <h2>{"Project details"}</h2>
          {summary}
          <MpButton onClick={reset}>{"Start another application"}</MpButton>
        </section>
      )}
    </section>
  );
}
