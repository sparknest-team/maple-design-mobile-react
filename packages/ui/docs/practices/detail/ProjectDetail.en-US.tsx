import { useState } from "react";

type Fields = { name: string; owner: string; plan: string; budget: string };
type Activity = { action: "created" | "delivered" | "archive" | "restore" | "edit" | "complete" | "reopen" | "note"; text?: string; at?: number };
type Schedule = { startDate: string; dueDate: string };
type Project = Fields & Partial<Schedule> & {
  id: string;
  status: "active" | "done";
  archived: boolean;
  completed?: string[];
  activity?: Activity[];
};

const storageKey = "maple-react-projects-en-US";
const fields = { name: "Project name", owner: "Owner", plan: "Delivery plan", budget: "Budget" };
const tasks = [
  { id: "requirements", label: "Review requirements" },
  { id: "delivery", label: "Deliver the work" },
  { id: "acceptance", label: "Confirm acceptance" },
];
const samples: Project[] = [
  { id: "sample-1", startDate: "2026-12-01", dueDate: "2026-12-13", name: "Site maintenance", owner: "Hui Lin", plan: "Inspect equipment", budget: "1200", status: "active", archived: false },
  { id: "sample-2", startDate: "2026-12-01", dueDate: "2026-12-07", name: "Dispatch workflow", owner: "Ya Su", plan: "Update the handover checklist", budget: "850", status: "done", archived: false },
  { id: "sample-3", startDate: "2026-12-01", dueDate: "2026-12-18", name: "Transport register", owner: "Nan Zhou", plan: "Review transport records", budget: "750", status: "active", archived: false },
];
const actions = { display: "flex", flexWrap: "wrap", gap: 8 } as const;

function isProject(value: unknown): value is Project {
  if (!value || typeof value !== "object") return false;
  const project = value as Partial<Project>;
  return typeof project.id === "string" && typeof project.archived === "boolean" &&
    Object.keys(fields).every(field => typeof project[field as keyof Fields] === "string") &&
    (project.status === "active" || project.status === "done");
}

function isActivity(value: unknown): value is Activity {
  if (!value || typeof value !== "object") return false;
  const activity = value as Partial<Activity>;
  return ["created", "delivered", "archive", "restore", "edit", "complete", "reopen", "note"].some(action => action === activity.action) &&
    (activity.text === undefined || typeof activity.text === "string");
}

function readProjects() {
  const projects = new Map(samples.map(project => [project.id, project]));
  try {
    const stored: unknown = JSON.parse(sessionStorage.getItem(storageKey) ?? "[]");
    if (Array.isArray(stored)) for (const project of stored) {
      if (!isProject(project)) continue;
      projects.set(project.id, {
        ...project,
        startDate: typeof project.startDate === "string" ? project.startDate : projects.get(project.id)?.startDate,
        dueDate: typeof project.dueDate === "string" ? project.dueDate : projects.get(project.id)?.dueDate,
        completed: Array.isArray(project.completed) ? project.completed.filter(id => tasks.some(task => task.id === id)) : undefined,
        activity: Array.isArray(project.activity) ? project.activity.filter(isActivity) : undefined,
      });
    }
  } catch {
    // The sample records remain available when storage is unavailable.
  }
  return [...projects.values()];
}

function activityText(activity: Activity) {
  if (activity.action === "created") return "Project created";
  if (activity.action === "delivered") return "Project delivered";
  if (activity.action === "archive") return "Project archived";
  if (activity.action === "restore") return "Project restored";
  if (activity.action === "edit") return "Project details updated.";
  if (activity.action === "note") return activity.text;
  const label = tasks.find(task => task.id === activity.text)?.label;
  return label && (activity.action === "complete" ? "Completed: " : "Reopened: ") + label;
}

export default function ProjectDetail() {
  const [projects, setProjects] = useState(readProjects);
  const [projectId, setProjectId] = useState(() =>
    typeof window === "undefined" ? "" : new URLSearchParams(window.location.search).get("project") ?? "",
  );
  const [draft, setDraft] = useState<Fields & Schedule>();
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const project = projects.find(item => item.id === projectId) ?? projects[0];
  const completed = project.status === "done" ? tasks.map(task => task.id) : project.completed ?? [];
  const percent = Math.round(tasks.filter(task => completed.includes(task.id)).length * 100 / tasks.length);

  function save(updates: Partial<Project>, activity: Activity) {
    const records = readProjects();
    const latest = records.find(item => item.id === project.id) ?? project;
    const next = records.map(item => item.id === latest.id ?
      { ...latest, ...updates, activity: [{ ...activity, at: Date.now() }, ...(latest.activity ?? [])] } : item);
    try {
      sessionStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      setError("The project could not be saved. Check browser storage.");
      return false;
    }
    setProjects(next);
    setError("");
    return true;
  }

  function saveDetails() {
    if (!draft) return;
    if (draft.startDate && draft.dueDate && draft.dueDate < draft.startDate) {
      setError("The due date must be on or after the start date.");
      return;
    }
    const next = { name: draft.name.trim(), owner: draft.owner.trim(), plan: draft.plan.trim(), budget: draft.budget.trim() };
    if (!next.name || !next.owner || !next.plan ||
      !/^\d+(?:\.\d{1,2})?$/.test(next.budget) || !Number.isFinite(Number(next.budget)) || Number(next.budget) <= 0) {
      setError("Complete the required fields and enter a positive budget.");
      return;
    }
    if (save({ ...next, startDate: draft.startDate, dueDate: draft.dueDate }, { action: "edit" })) setDraft(undefined);
  }

  function toggleTask(id: string, checked: boolean) {
    const next = checked ? [...new Set([...completed, id])] : completed.filter(value => value !== id);
    save({ completed: next, status: next.length === tasks.length ? "done" : "active" },
      { action: checked ? "complete" : "reopen", text: id });
  }

  return (
    <section aria-label="Project delivery details" style={{ display: "grid", gap: 16 }}>
      <label>Project{" "}
        <select value={project.id} onChange={event => {
          setProjectId(event.target.value);
          setDraft(undefined);
          setNote("");
          setError("");
        }}>
          {projects.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
        </select>
      </label>
      {project.archived && <p role="status">Restore this project from the search list to edit it.</p>}
      {error && <p role="alert">{error}</p>}
      {draft ? (
        <form onSubmit={event => { event.preventDefault(); saveDetails(); }} style={{ display: "grid", gap: 8 }}>
          {(Object.keys(fields) as (keyof Fields)[]).map(field => (
            <label key={field}>{fields[field]}
              <MpInput aria-label={fields[field]} editMode="direct" value={draft[field]} onValueChange={value =>
                setDraft(current => current && { ...current, [field]: value ?? "" })} />
            </label>
          ))}
          {(["startDate", "dueDate"] as const).map(field => (
            <label key={field}>{field === "startDate" ? "Start date" : "Due date"}{" "}
              <input type="date" value={draft[field]} onChange={event => {
                const value = event.target.value;
                setDraft(current => current && { ...current, [field]: value });
                setError("");
              }} />
            </label>
          ))}
          <div style={actions}>
            <MpButton status="primary" htmlType="submit">Save changes</MpButton>
            <MpButton onClick={() => { setDraft(undefined); setError(""); }}>Cancel changes</MpButton>
          </div>
        </form>
      ) : (
        <div>
          <h2>{project.name}</h2>
          <dl>
            <dt>{fields.owner}</dt><dd>{project.owner}</dd>
            <dt>{fields.plan}</dt><dd>{project.plan}</dd>
            <dt>{fields.budget}</dt><dd>{project.budget}</dd>
            {project.startDate && <><dt>Start date</dt><dd><time dateTime={project.startDate}>{project.startDate}</time></dd></>}
            {project.dueDate && <><dt>Due date</dt><dd><time dateTime={project.dueDate}>{project.dueDate}</time></dd></>}
          </dl>
          <MpButton disabled={project.archived} onClick={() => setDraft({
            name: project.name, owner: project.owner, plan: project.plan, budget: project.budget,
            startDate: project.startDate ?? "", dueDate: project.dueDate ?? "",
          })}>Edit details</MpButton>
        </div>
      )}
      <div>
        <h2>Delivery tasks</h2>
        <MpProgress percent={percent} aria-label="Delivery progress" />
        <ul>
          {tasks.map(task => <li key={task.id}>
            <MpCheckbox editMode="direct" checked={completed.includes(task.id)} disabled={project.archived}
              onValueChange={checked => toggleTask(task.id, checked === true)}>{task.label}</MpCheckbox>
          </li>)}
        </ul>
      </div>
      <div>
        <h2>Activity history</h2>
        <form style={actions} onSubmit={event => {
          event.preventDefault();
          const text = note.trim();
          if (text && !project.archived && save({}, { action: "note", text })) setNote("");
        }}>
          <MpInput aria-label="Follow-up note" editMode="direct" value={note} disabled={project.archived}
            onValueChange={value => setNote(value ?? "")} />
          <MpButton htmlType="submit" disabled={project.archived || !note.trim()}>Add note</MpButton>
        </form>
        {project.activity?.length ? <ul>{project.activity.map((item, index) =>
          <li key={index}>{activityText(item)}</li>)}</ul> : <p>No activity yet.</p>}
      </div>
    </section>
  );
}
