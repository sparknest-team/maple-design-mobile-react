import { useState } from "react";

type Project = { id: string; name: string; owner: string; plan: string; budget: string; status: "active" | "done"; archived: boolean; activity?: { action: string; at?: number }[] };
type Filters = { keyword: string; status: "" | Project["status"]; archived: boolean };

const storageKey = "maple-react-projects-zh-CN";
const defaults: Filters = { keyword: "", status: "", archived: false };
const samples: Project[] = [
  { id: "sample-1", name: "站点运维", owner: "林慧", plan: "巡检设备", budget: "1200", status: "active", archived: false },
  { id: "sample-2", name: "出库流程", owner: "苏雅", plan: "更新交接清单", budget: "850", status: "done", archived: false },
  { id: "sample-3", name: "运输台账", owner: "周楠", plan: "核对运输单据", budget: "750", status: "active", archived: false },
];
const pageSize = 3;
const fields = { name: "项目名称", owner: "负责人", plan: "执行计划", budget: "预算金额" };
const statuses = { active: "进行中", done: "已交付" };
const actions = { display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" } as const;

function isProject(value: unknown): value is Project {
  if (!value || typeof value !== "object") return false;
  const project = value as Partial<Project>;
  return typeof project.id === "string" && typeof project.name === "string" &&
    typeof project.owner === "string" && typeof project.plan === "string" &&
    typeof project.budget === "string" && typeof project.archived === "boolean" &&
    (project.status === "active" || project.status === "done");
}

function readProjects(): Project[] {
  try {
    const stored: unknown = JSON.parse(sessionStorage.getItem(storageKey) ?? "[]");
    if (Array.isArray(stored)) {
      const projects = new Map(samples.map(project => [project.id, project]));
      for (const project of stored) if (isProject(project)) projects.set(project.id, project);
      return [...projects.values()];
    }
  } catch {
    // Storage may be unavailable when the example is rendered on the server.
  }
  return samples;
}

function csvCell(value: string) {
  const text = /^[\s]*[=+@-]/.test(value) ? "'" + value : value;
  return '"' + text.replaceAll('"', '""') + '"';
}

export default function ProjectList({ detailHref }: { detailHref?: (id: string) => string } = {}) {
  const [projects, setProjects] = useState(readProjects);
  const [filters, setFilters] = useState(defaults);
  const [applied, setApplied] = useState(defaults);
  const [selected, setSelected] = useState<string[]>([]);
  const [page, setPage] = useState(0);
  const [detail, setDetail] = useState<string>();
  const [edited, setEdited] = useState<Project>();
  const [error, setError] = useState("");
  const keyword = applied.keyword.trim().toLowerCase();
  const visible = projects.filter(project => project.archived === applied.archived &&
    (!applied.status || project.status === applied.status) &&
    (!keyword || (project.name + " " + project.owner).toLowerCase().includes(keyword)));
  const lastPage = Math.max(0, Math.ceil(visible.length / pageSize) - 1);
  const pageIndex = Math.min(page, lastPage);
  const pageRows = visible.slice(pageIndex * pageSize, (pageIndex + 1) * pageSize);
  const current = projects.find(project => project.id === detail);

  function apply(next: Filters) {
    setApplied(next);
    setSelected([]);
    setPage(0);
  }

  function persist(next: Project[]) {
    try {
      sessionStorage.setItem(storageKey, JSON.stringify(next));
      setProjects(next);
      setSelected([]);
      setError("");
      return true;
    } catch {
      setError("无法保存项目，请检查浏览器存储。");
      return false;
    }
  }

  function setArchived() {
    if (persist(projects.map(project => selected.includes(project.id) ?
      { ...project, archived: !applied.archived, activity: [{ action: applied.archived ? "restore" : "archive", at: Date.now() }, ...(Array.isArray(project.activity) ? project.activity : [])] } : project))) {
      setDetail(undefined);
      setSelected([]);
      setPage(0);
    }
  }

  function saveEdit(project: Project) {
    const updated = { ...project, name: project.name.trim(), owner: project.owner.trim(), plan: project.plan.trim() };
    if (!updated.name || !updated.owner || !updated.plan ||
      !/^\d+(?:\.\d{1,2})?$/.test(updated.budget) || !Number.isFinite(Number(updated.budget)) || Number(updated.budget) <= 0) {
      setError("请填写必填项，并输入有效的正数预算。");
      return;
    }
    if (persist(projects.map(item => item.id === updated.id ? { ...updated, activity: [{ action: "edit", at: Date.now() }, ...(Array.isArray(item.activity) ? item.activity : [])] } : item))) setEdited(undefined);
  }

  function download() {
    const rows = [Object.values(fields).concat("状态"), ...visible.map(project =>
      [project.name, project.owner, project.plan, project.budget, statuses[project.status]])];
    const csv = rows.map(row => row.map(csvCell).join(",")).join("\r\n");
    const href = URL.createObjectURL(new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = href;
    link.download = "projects.csv";
    link.click();
    setTimeout(() => URL.revokeObjectURL(href), 0);
  }

  function selection(project: Project) {
    return <input type="checkbox" aria-label={"选择项目：" + project.name} checked={selected.includes(project.id)}
      onChange={event => {
        const checked = event.target.checked;
        setSelected(previous => checked ? [...previous, project.id] : previous.filter(id => id !== project.id));
      }} />;
  }

  function projectActions(project: Project) {
    return <div style={actions}>
      <MpButton onClick={() => { setDetail(project.id); setEdited(undefined); }}>{"查看"}</MpButton>
      {!project.archived && <MpButton onClick={() => { setDetail(project.id); setEdited(project); }}>{"编辑"}</MpButton>}
      {!project.archived && project.status === "active" && <MpButton onClick={() => {
        persist(projects.map(item => item.id === project.id ? { ...item, status: "done", activity: [{ action: "delivered", at: Date.now() }, ...(Array.isArray(item.activity) ? item.activity : [])] } : item));
      }}>{"标记交付"}</MpButton>}
    </div>;
  }

  return (
    <section aria-label={"项目查询列表"} style={{ display: "grid", gap: 16 }}>
      <form style={actions} onSubmit={event => { event.preventDefault(); apply(filters); }}>
        <MpInput aria-label={"关键词"} value={filters.keyword} editMode="direct"
          onValueChange={value => setFilters(current => ({ ...current, keyword: value ?? "" }))} />
        <label>{"状态"} <select value={filters.status} onChange={event => setFilters(current =>
          ({ ...current, status: event.target.value as Filters["status"] }))}>
          <option value="">{"全部状态"}</option><option value="active">{statuses.active}</option><option value="done">{statuses.done}</option>
        </select></label>
        <label><input type="checkbox" checked={filters.archived}
          onChange={event => { const archived = event.target.checked; setFilters(current => ({ ...current, archived })); }} /> {"查看已归档项目"}</label>
        <MpButton htmlType="submit" status="primary">{"查询"}</MpButton>
        <MpButton onClick={() => { setFilters(defaults); apply(defaults); }}>{"清空筛选"}</MpButton>
      </form>
      <div style={actions}>
        <MpButton disabled={selected.length === 0} onClick={setArchived}>{applied.archived ? "恢复所选" : "归档所选"}</MpButton>
        <MpButton disabled={visible.length === 0} onClick={download}>{"导出当前结果"}</MpButton>
      </div>
      {error && <p role="alert">{error}</p>}
      {visible.length === 0 ? <p role="status">{"没有符合条件的项目。"}</p> : <div style={{ display: "grid", gap: 8 }}>
        {pageRows.map(project => (
          <MpCard key={project.id} title={project.name} subtitle={project.owner + " · " + statuses[project.status]}>
            {selection(project)}
            {projectActions(project)}
          </MpCard>
        ))}
      </div>}
      <div style={actions}>
        <MpButton disabled={pageIndex === 0} onClick={() => setPage(pageIndex - 1)}>{"上一页"}</MpButton>
        <output aria-label={"当前页"}>{pageIndex + 1} / {lastPage + 1}</output>
        <MpButton disabled={pageIndex === lastPage} onClick={() => setPage(pageIndex + 1)}>{"下一页"}</MpButton>
      </div>
      {current && (
        <section aria-label={"项目详情"}>
          <h2>{"项目详情"}</h2>
          {edited?.id === current.id ? (
            <form onSubmit={event => { event.preventDefault(); saveEdit(edited); }}>
              {(Object.keys(fields) as (keyof typeof fields)[]).map(field => (
                <label key={field}>{fields[field]}
                  <MpInput aria-label={fields[field]} value={edited[field]} editMode="direct"
                    onValueChange={value => setEdited(project => project && ({ ...project, [field]: value ?? "" }))} />
                </label>
              ))}
              <div style={actions}>
                <MpButton htmlType="submit" status="primary">{"保存修改"}</MpButton>
                <MpButton onClick={() => { setEdited(undefined); setError(""); }}>{"取消修改"}</MpButton>
              </div>
            </form>
          ) : (
            <dl>
              {(Object.keys(fields) as (keyof typeof fields)[]).map(field =>
                <div key={field}><dt>{fields[field]}</dt><dd>{current[field]}</dd></div>)}
            </dl>
          )}
          {detailHref && !edited && <a data-docs-link href={detailHref(current.id)}>打开完整项目详情</a>}
          <MpButton onClick={() => { setDetail(undefined); setEdited(undefined); setError(""); }}>{"关闭详情"}</MpButton>
        </section>
      )}
    </section>
  );
}
