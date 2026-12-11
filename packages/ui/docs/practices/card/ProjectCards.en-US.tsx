import { useState } from "react";

type Fields = { name: string; owner: string; plan: string; budget: string };
type Project = Fields & { id: string; status: "active" | "done"; archived: boolean; completed?: string[]; activity?: { action: string; at?: number }[] };
type Filters = { keyword: string; status: "" | Project["status"]; archived: boolean; favorites: boolean };

const projectsKey = "maple-react-projects-en-US";
const favoritesKey = "maple-react-project-favorites-en-US";
const defaults: Filters = { keyword: "", status: "", archived: false, favorites: false };
const blank: Fields = { name: "", owner: "", plan: "", budget: "" };
const fields = { name: "Project name", owner: "Owner", plan: "Delivery plan", budget: "Budget" };
const statuses = { active: "In progress", done: "Delivered" };
const taskIds = ["requirements", "delivery", "acceptance"];
const samples: Project[] = [
  { id: "sample-1", name: "Site maintenance", owner: "Hui Lin", plan: "Inspect equipment", budget: "1200", status: "active", archived: false },
  { id: "sample-2", name: "Dispatch workflow", owner: "Ya Su", plan: "Update the handover checklist", budget: "850", status: "done", archived: false },
  { id: "sample-3", name: "Transport register", owner: "Nan Zhou", plan: "Review transport records", budget: "750", status: "active", archived: false },
];
const actions = { display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" } as const;

function isProject(value: unknown): value is Project {
  if (!value || typeof value !== "object") return false;
  const project = value as Partial<Project>;
  return typeof project.id === "string" && typeof project.archived === "boolean" &&
    Object.keys(fields).every(field => typeof project[field as keyof Fields] === "string") &&
    (project.status === "active" || project.status === "done");
}

function readProjects() {
  const projects = new Map(samples.map(project => [project.id, project]));
  try {
    const stored: unknown = JSON.parse(sessionStorage.getItem(projectsKey) ?? "[]");
    if (Array.isArray(stored)) for (const project of stored) {
      if (isProject(project)) projects.set(project.id, project);
    }
  } catch {
    // Use the sample projects when storage is unavailable.
  }
  return [...projects.values()];
}

function readFavorites(): string[] {
  try {
    const stored: unknown = JSON.parse(sessionStorage.getItem(favoritesKey) ?? "[]");
    if (Array.isArray(stored)) return [...new Set(stored.filter((id): id is string => typeof id === "string"))];
  } catch {
    // First-time visitors begin without saved favorites.
  }
  return [];
}

function progress(project: Project) {
  if (project.status === "done") return 100;
  const completed = project.completed;
  if (!Array.isArray(completed)) return 0;
  return Math.round(taskIds.filter(id => completed.includes(id)).length * 100 / taskIds.length);
}

export default function ProjectCards({ detailHref }: { detailHref?: (id: string) => string } = {}) {
  const [projects, setProjects] = useState(readProjects);
  const [favorites, setFavorites] = useState(readFavorites);
  const [filters, setFilters] = useState(defaults);
  const [applied, setApplied] = useState(defaults);
  const [editing, setEditing] = useState<{ id?: string; fields: Fields }>();
  const [expanded, setExpanded] = useState<string>();
  const [error, setError] = useState("");
  const keyword = applied.keyword.trim().toLowerCase();
  const visible = projects.filter(project => project.archived === applied.archived &&
    (!applied.status || project.status === applied.status) &&
    (!applied.favorites || favorites.includes(project.id)) &&
    (!keyword || [project.id, project.name, project.owner].join(" ").toLowerCase().includes(keyword)));

  function toggleFavorite(id: string) {
    const saved = readFavorites();
    const next = saved.includes(id) ? saved.filter(value => value !== id) : [...saved, id];
    try {
      sessionStorage.setItem(favoritesKey, JSON.stringify(next));
      setFavorites(next);
      setError("");
    } catch {
      setError("Favorites could not be saved. Check browser storage.");
    }
  }

  function persist(next: Project[]) {
    try {
      sessionStorage.setItem(projectsKey, JSON.stringify(next));
      setProjects(next);
      setError("");
      return true;
    } catch {
      setError("The project could not be saved. Check browser storage.");
      return false;
    }
  }

  function saveDetails() {
    if (!editing) return;
    const { name, owner, plan, budget } = editing.fields;
    const updated = { name: name.trim(), owner: owner.trim(), plan: plan.trim(), budget: budget.trim() };
    if (!updated.name || !updated.owner || !updated.plan ||
      !/^\d+(?:\.\d{1,2})?$/.test(updated.budget) || !Number.isFinite(Number(updated.budget)) || Number(updated.budget) <= 0) {
      setError("Complete the required fields and enter a positive budget.");
      return;
    }
    const saved = readProjects();
    if (editing.id) {
      if (persist(saved.map(project => project.id === editing.id ? { ...project, ...updated, activity: [{ action: "edit", at: Date.now() }, ...(Array.isArray(project.activity) ? project.activity : [])] } : project))) setEditing(undefined);
    } else {
      const created: Project = { ...updated, id: crypto.randomUUID(), status: "active", archived: false, activity: [{ action: "created", at: Date.now() }] };
      if (persist([...saved, created])) {
        setEditing(undefined);
        setFilters(defaults);
        setApplied(defaults);
      }
    }
  }

  return (
    <section aria-label="Project card workspace" style={{ display: "grid", gap: 16 }}>
      <MpButton status="primary" style={{ justifySelf: "start" }} onClick={() => { setEditing({ fields: blank }); setError(""); }}>Quick create</MpButton>
      <form style={actions} onSubmit={event => { event.preventDefault(); setApplied(filters); }}>
        <MpInput aria-label="Keyword" value={filters.keyword} editMode="direct"
          onValueChange={keyword => setFilters(current => ({ ...current, keyword: keyword ?? "" }))} />
        <label>Project status{" "}
          <select value={filters.status} onChange={event => {
            const status = event.target.value as Filters["status"];
            setFilters(current => ({ ...current, status }));
          }}>
            <option value="">All statuses</option>
            <option value="active">{statuses.active}</option>
            <option value="done">{statuses.done}</option>
          </select>
        </label>
        <MpCheckbox editMode="direct" checked={filters.favorites}
          onValueChange={checked => setFilters(current => ({ ...current, favorites: checked === true }))}>Favorites only</MpCheckbox>
        <MpCheckbox editMode="direct" checked={filters.archived}
          onValueChange={checked => setFilters(current => ({ ...current, archived: checked === true }))}>Show archived projects</MpCheckbox>
        <MpButton status="primary" htmlType="submit">Search projects</MpButton>
        <MpButton onClick={() => { setFilters(defaults); setApplied(defaults); }}>Clear filters</MpButton>
      </form>
      {error && <p role="alert">{error}</p>}
      {editing && (
        <form aria-label={editing.id ? "Edit details" : "Quick create"} onSubmit={event => { event.preventDefault(); saveDetails(); }}
          style={{ display: "grid", gap: 8 }}>
          <h2>{editing.id ? "Edit details" : "Quick create"}</h2>
          {(Object.keys(fields) as (keyof Fields)[]).map(field => (
            <label key={field}>{fields[field]}
              <MpInput editMode="direct" value={editing.fields[field]} onValueChange={value =>
                setEditing(current => current && { ...current, fields: { ...current.fields, [field]: value ?? "" } })} />
            </label>
          ))}
          <div style={actions}>
            <MpButton status="primary" htmlType="submit">Save changes</MpButton>
            <MpButton onClick={() => { setEditing(undefined); setError(""); }}>Cancel changes</MpButton>
          </div>
        </form>
      )}
      <p role="status">Projects: {visible.length} · Favorites: {favorites.length}</p>
      {visible.length === 0 ? <p>No projects match the current filters.</p> : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))", gap: 16 }}>
          {visible.map(project => {
            const saved = favorites.includes(project.id);
            const id = detailHref?.(project.id);
            return <MpCard key={project.id} title={project.name} headingLevel={2} subtitle={project.owner}
              titleAction={<MpTag status={project.status === "done" ? "success" : "primary"}>{statuses[project.status]}</MpTag>}
              footer={<div style={actions}>
                {id ? <a data-docs-link href={id}>Open project</a> : <MpButton aria-expanded={expanded === project.id}
                  onClick={() => setExpanded(expanded === project.id ? undefined : project.id)}>Open project</MpButton>}
                <MpButton aria-label={"Favorite: " + project.name} aria-pressed={saved} onClick={() => toggleFavorite(project.id)}>
                  {saved ? "Remove from favorites" : "Add to favorites"}
                </MpButton>
                {project.archived ? <MpButton onClick={() => {
                  persist(readProjects().map(item => item.id === project.id ? { ...item, archived: false, activity: [{ action: "restore", at: Date.now() }, ...(Array.isArray(item.activity) ? item.activity : [])] } : item));
                }}>Restore project</MpButton> : <MpButton onClick={() => { setEditing({ id: project.id, fields: project }); setError(""); }}>Edit details</MpButton>}
              </div>}>
              <p>{fields.budget} {project.budget}</p>
              <MpProgress percent={progress(project)} aria-label={"Delivery progress: " + project.name} />
              {expanded === project.id && <p>{project.plan}</p>}
            </MpCard>;
          })}
        </div>
      )}
    </section>
  );
}
