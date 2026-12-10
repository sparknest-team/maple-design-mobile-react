import { useState } from "react";

const storageKey = "maple-react-projects-en-US";
const draftKey = "maple-react-project-draft-en-US";
const favoritesKey = "maple-react-project-favorites-en-US";
const categories = { engineering: "Engineering", design: "Design", operations: "Operations", uncategorized: "Uncategorized" };
type Category = keyof typeof categories;
const categoryNames = Object.keys(categories) as Category[];
const taskLabels = { requirements: "Review requirements", delivery: "Deliver the work", acceptance: "Confirm acceptance" };
const taskIds = Object.keys(taskLabels);
type Activity = { action: "created" | "delivered" | "archive" | "restore" | "edit" | "note" | "complete" | "reopen"; text?: string; at?: number };
type Project = {
  id: string;
  name: string;
  owner: string;
  plan: string;
  budget: string;
  status: "active" | "done";
  archived: boolean;
  startDate?: string;
  dueDate?: string;
  category?: Category;
  completed?: string[];
  activity?: Activity[];
};

const samples: Project[] = [
  { id: "sample-1", startDate: "2026-12-01", dueDate: "2026-12-13", category: "engineering", name: "Site maintenance", owner: "Hui Lin", plan: "Inspect equipment", budget: "1200", status: "active", archived: false },
  { id: "sample-2", startDate: "2026-12-01", dueDate: "2026-12-07", category: "design", name: "Dispatch workflow", owner: "Ya Su", plan: "Update the handover checklist", budget: "850", status: "done", archived: false },
  { id: "sample-3", startDate: "2026-12-01", dueDate: "2026-12-18", category: "operations", name: "Transport register", owner: "Nan Zhou", plan: "Review transport records", budget: "750", status: "active", archived: false },
];
const actions = { display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" } as const;
const cardGrid = { display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))" };
const stack = { display: "grid", gap: 16 };

function isCategory(value: unknown): value is Category {
  return typeof value === "string" && Object.hasOwn(categories, value);
}

function isActivity(value: unknown): value is Activity {
  if (!value || typeof value !== "object") return false;
  const event = value as Partial<Activity>;
  return ["created", "delivered", "archive", "restore", "edit", "note", "complete", "reopen"].some(action => action === event.action) &&
    (event.text === undefined || typeof event.text === "string") &&
    (event.at === undefined || (typeof event.at === "number" && Number.isFinite(new Date(event.at).getTime())));
}

function isProject(value: unknown): value is Project {
  if (!value || typeof value !== "object") return false;
  const project = value as Partial<Project>;
  return typeof project.id === "string" && typeof project.name === "string" &&
    typeof project.owner === "string" && typeof project.plan === "string" &&
    typeof project.budget === "string" && typeof project.archived === "boolean" &&
    (project.status === "active" || project.status === "done");
}

function readProjects() {
  const projects = new Map(samples.map(project => [project.id, project]));
  try {
    const saved: unknown = JSON.parse(sessionStorage.getItem(storageKey) ?? "[]");
    if (Array.isArray(saved)) for (const project of saved) {
      if (!isProject(project)) continue;
      projects.set(project.id, {
        ...project,
        startDate: typeof project.startDate === "string" ? project.startDate : projects.get(project.id)?.startDate,
        dueDate: typeof project.dueDate === "string" ? project.dueDate : projects.get(project.id)?.dueDate,
        category: isCategory(project.category) ? project.category : projects.get(project.id)?.category ?? "uncategorized",
        completed: Array.isArray(project.completed) ? project.completed.filter(id => taskIds.includes(id)) : undefined,
        activity: Array.isArray(project.activity) ? project.activity.filter(isActivity) : undefined,
      });
    }
  } catch {
    // The sample records remain available when browser storage cannot be read.
  }
  return [...projects.values()];
}

function percent(completed: number, total: number) {
  return total ? Math.round(completed * 100 / total) : 0;
}

function activityText(event: Activity) {
  if (event.action === "created") return "Project created";
  if (event.action === "delivered") return "Project delivered";
  if (event.action === "archive") return "Project archived";
  if (event.action === "restore") return "Project restored";
  if (event.action === "edit") return "Project details updated";
  if (event.action === "note") return event.text;
  if (event.text && Object.hasOwn(taskLabels, event.text)) {
    return (event.action === "complete" ? "Completed: " : "Reopened: ") +
      taskLabels[event.text as keyof typeof taskLabels];
  }
}

export default function ProjectDashboard({ detailHref }: { detailHref?: (id: string) => string } = {}) {
  const [projects, setProjects] = useState(readProjects);
  const [scope, setScope] = useState<Category | "all">("all");
  const [selected, setSelected] = useState<string>();
  const [confirmReset, setConfirmReset] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const active = projects.filter(project => !project.archived);
  const visible = active.filter(project => scope === "all" || project.category === scope);
  const delivered = visible.filter(project => project.status === "done").length;
  const budget = visible.reduce((total, project) => {
    const amount = Number(project.budget);
    return Number.isFinite(amount) && amount > 0 ? total + amount : total;
  }, 0);
  const tasks = visible.filter(project => project.status === "active").slice(0, 4);
  const events = projects.filter(project => scope === "all" || project.category === scope).flatMap(project => (project.activity ?? []).map(event => ({ project, event })))
    .sort((a, b) => (b.event.at ?? 0) - (a.event.at ?? 0)).slice(0, 6);

  function deliver(id: string) {
    const records = readProjects();
    const project = records.find(item => item.id === id && !item.archived && item.status === "active");
    if (!project) {
      setProjects(records);
      return;
    }
    const activity: Activity = { action: "delivered", at: Date.now() };
    const next = records.map(item => item.id === id
      ? { ...item, status: "done" as const, completed: taskIds, activity: [activity, ...(item.activity ?? [])] }
      : item);
    try {
      sessionStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      setError("The delivery could not be saved. Check browser storage.");
      return;
    }
    setProjects(next);
    setError("");
    setNotice(project.name + " was delivered.");
  }

  function reset() {
    try {
      for (const key of [storageKey, draftKey, favoritesKey]) sessionStorage.removeItem(key);
    } catch {
      setError("The workspace could not be reset. Check browser storage.");
      return;
    }
    setProjects(samples);
    setScope("all");
    setSelected(undefined);
    setConfirmReset(false);
    setError("");
    setNotice("The sample workspace was reset.");
  }

  function openProject(project: Project) {
    return detailHref
      ? <a data-docs-link href={detailHref(project.id)} aria-label={"Open project: " + project.name}>Open project</a>
      : <MpButton aria-expanded={selected === project.id}
          aria-label={"Open project: " + project.name}
          onClick={() => setSelected(current => current === project.id ? undefined : project.id)}>Open project</MpButton>;
  }

  return (
    <section aria-label="Project dashboard" style={stack}>
      <div style={actions}>
        {confirmReset ? <>
          <span>Restore the sample data and clear projects, drafts and favorites in this tab?</span>
          <MpButton status="danger" onClick={reset}>Confirm workspace reset</MpButton>
          <MpButton onClick={() => setConfirmReset(false)}>Cancel</MpButton>
        </> : <MpButton onClick={() => setConfirmReset(true)}>Reset workspace</MpButton>}
      </div>
      <MpCard title="Overview" headingLevel={2}>
        <div style={stack}>
          <label>Scope{" "}
            <select value={scope} onChange={event => {
              const value = event.target.value;
              if (value === "all" || isCategory(value)) setScope(value);
              setSelected(undefined);
              setNotice("");
            }}>
              <option value="all">All categories</option>
              {categoryNames.map(key => <option key={key} value={key}>{categories[key]}</option>)}
            </select>
          </label>
          <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 130px), 1fr))" }}>
            <MpStatistic title="Projects in scope" value={visible.length} />
            <MpStatistic title="Delivered projects" value={delivered} />
            <MpStatistic title="Budget (CNY)" value={budget} precision={2} showGroupSeparator />
            <MpStatistic title="Completion rate" value={percent(delivered, visible.length)} suffix="%" />
          </div>
        </div>
      </MpCard>
      <div style={cardGrid}>
        <MpCard title="My tasks" headingLevel={2}>
          <div style={stack}>
            {tasks.map(project => (
              <MpCard key={project.id} title={project.name} subtitle={project.owner} headingLevel={3} footer={<div style={actions}>
                {openProject(project)}
                <MpButton onClick={() => deliver(project.id)} aria-label={"Mark delivered: " + project.name}>Mark delivered</MpButton>
              </div>}>
                {project.dueDate && <p>Due date{" "}<time dateTime={project.dueDate}>{project.dueDate}</time></p>}
                <MpProgress aria-label={"Delivery progress: " + project.name}
                  percent={percent(new Set(project.completed ?? []).size, taskIds.length)} />
                {selected === project.id && <p>{project.plan}</p>}
              </MpCard>
            ))}
            {tasks.length === 0 && <p>{visible.length ? "All projects in this scope have been delivered." : "There are no projects in this scope."}</p>}
          </div>
        </MpCard>
        <div style={stack}>
          <MpCard title="Deliveries by category" headingLevel={2}>
            {categoryNames.map(category => {
              const total = active.filter(project => project.category === category);
              const count = total.filter(project => project.status === "done").length;
              return <div key={category}>
                <p>{categories[category]} · {count} / {total.length}</p>
                <MpProgress aria-label={categories[category]} percent={percent(count, total.length)} />
              </div>;
            })}
          </MpCard>
          <MpCard title="Recent activity" headingLevel={2}>
            {events.length ? <ul>{events.map(({ project, event }, index) => (
              <li key={project.id + "-" + index}>
                {event.at !== undefined && <>{new Date(event.at).toLocaleString("en-US")}{" · "}</>}
                <span>{project.name}{" · "}{activityText(event)}</span>
                {" "}{openProject(project)}
                {selected === project.id && <p>{project.plan}</p>}
              </li>
            ))}</ul> : <p>No activity yet.</p>}
          </MpCard>
        </div>
      </div>
      <p role="status">{notice}</p>
      {error && <p role="alert">{error}</p>}
    </section>
  );
}
