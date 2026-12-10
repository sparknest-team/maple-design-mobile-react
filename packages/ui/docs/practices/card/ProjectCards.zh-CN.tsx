import { useState } from "react";

type Fields = { name: string; owner: string; plan: string; budget: string };
type Project = Fields & { id: string; status: "active" | "done"; archived: boolean; completed?: string[]; activity?: { action: string; at?: number }[] };
type Filters = { keyword: string; status: "" | Project["status"]; archived: boolean; favorites: boolean };

const projectsKey = "maple-react-projects-zh-CN";
const favoritesKey = "maple-react-project-favorites-zh-CN";
const defaults: Filters = { keyword: "", status: "", archived: false, favorites: false };
const blank: Fields = { name: "", owner: "", plan: "", budget: "" };
const fields = { name: "项目名称", owner: "负责人", plan: "执行计划", budget: "预算金额" };
const statuses = { active: "进行中", done: "已交付" };
const taskIds = ["requirements", "delivery", "acceptance"];
const samples: Project[] = [
  { id: "sample-1", name: "站点运维", owner: "林慧", plan: "巡检设备", budget: "1200", status: "active", archived: false },
  { id: "sample-2", name: "出库流程", owner: "苏雅", plan: "更新交接清单", budget: "850", status: "done", archived: false },
  { id: "sample-3", name: "运输台账", owner: "周楠", plan: "核对运输单据", budget: "750", status: "active", archived: false },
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
      setError("收藏无法保存，请检查浏览器存储。");
    }
  }

  function persist(next: Project[]) {
    try {
      sessionStorage.setItem(projectsKey, JSON.stringify(next));
      setProjects(next);
      setError("");
      return true;
    } catch {
      setError("项目无法保存，请检查浏览器存储。");
      return false;
    }
  }

  function saveDetails() {
    if (!editing) return;
    const { name, owner, plan, budget } = editing.fields;
    const updated = { name: name.trim(), owner: owner.trim(), plan: plan.trim(), budget: budget.trim() };
    if (!updated.name || !updated.owner || !updated.plan ||
      !/^\d+(?:\.\d{1,2})?$/.test(updated.budget) || !Number.isFinite(Number(updated.budget)) || Number(updated.budget) <= 0) {
      setError("请填写必填项并输入大于零的预算。");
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
    <section aria-label="项目卡片工作区" style={{ display: "grid", gap: 16 }}>
      <MpButton status="primary" style={{ justifySelf: "start" }} onClick={() => { setEditing({ fields: blank }); setError(""); }}>快速创建</MpButton>
      <form style={actions} onSubmit={event => { event.preventDefault(); setApplied(filters); }}>
        <MpInput aria-label="关键词" value={filters.keyword} editMode="direct"
          onValueChange={keyword => setFilters(current => ({ ...current, keyword: keyword ?? "" }))} />
        <label>项目状态{" "}
          <select value={filters.status} onChange={event => {
            const status = event.target.value as Filters["status"];
            setFilters(current => ({ ...current, status }));
          }}>
            <option value="">全部状态</option>
            <option value="active">{statuses.active}</option>
            <option value="done">{statuses.done}</option>
          </select>
        </label>
        <MpCheckbox editMode="direct" checked={filters.favorites}
          onValueChange={checked => setFilters(current => ({ ...current, favorites: checked === true }))}>只看收藏</MpCheckbox>
        <MpCheckbox editMode="direct" checked={filters.archived}
          onValueChange={checked => setFilters(current => ({ ...current, archived: checked === true }))}>显示已归档项目</MpCheckbox>
        <MpButton status="primary" htmlType="submit">查询项目</MpButton>
        <MpButton onClick={() => { setFilters(defaults); setApplied(defaults); }}>清除筛选</MpButton>
      </form>
      {error && <p role="alert">{error}</p>}
      {editing && (
        <form aria-label={editing.id ? "编辑资料" : "快速创建"} onSubmit={event => { event.preventDefault(); saveDetails(); }}
          style={{ display: "grid", gap: 8 }}>
          <h2>{editing.id ? "编辑资料" : "快速创建"}</h2>
          {(Object.keys(fields) as (keyof Fields)[]).map(field => (
            <label key={field}>{fields[field]}
              <MpInput editMode="direct" value={editing.fields[field]} onValueChange={value =>
                setEditing(current => current && { ...current, fields: { ...current.fields, [field]: value ?? "" } })} />
            </label>
          ))}
          <div style={actions}>
            <MpButton status="primary" htmlType="submit">保存修改</MpButton>
            <MpButton onClick={() => { setEditing(undefined); setError(""); }}>取消修改</MpButton>
          </div>
        </form>
      )}
      <p role="status">项目数： {visible.length} · 收藏数： {favorites.length}</p>
      {visible.length === 0 ? <p>没有符合条件的项目。</p> : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))", gap: 16 }}>
          {visible.map(project => {
            const saved = favorites.includes(project.id);
            const id = detailHref?.(project.id);
            return <MpCard key={project.id} title={project.name} headingLevel={2} subtitle={project.owner}
              titleAction={<MpTag status={project.status === "done" ? "success" : "primary"}>{statuses[project.status]}</MpTag>}
              footer={<div style={actions}>
                {id ? <a data-docs-link href={id}>打开项目</a> : <MpButton aria-expanded={expanded === project.id}
                  onClick={() => setExpanded(expanded === project.id ? undefined : project.id)}>打开项目</MpButton>}
                <MpButton aria-label={"收藏：" + project.name} aria-pressed={saved} onClick={() => toggleFavorite(project.id)}>
                  {saved ? "取消收藏" : "加入收藏"}
                </MpButton>
                {project.archived ? <MpButton onClick={() => {
                  persist(readProjects().map(item => item.id === project.id ? { ...item, archived: false, activity: [{ action: "restore", at: Date.now() }, ...(Array.isArray(item.activity) ? item.activity : [])] } : item));
                }}>恢复项目</MpButton> : <MpButton onClick={() => { setEditing({ id: project.id, fields: project }); setError(""); }}>编辑资料</MpButton>}
              </div>}>
              <p>{fields.budget} {project.budget}</p>
              <MpProgress percent={progress(project)} aria-label={"交付进度：" + project.name} />
              {expanded === project.id && <p>{project.plan}</p>}
            </MpCard>;
          })}
        </div>
      )}
    </section>
  );
}
