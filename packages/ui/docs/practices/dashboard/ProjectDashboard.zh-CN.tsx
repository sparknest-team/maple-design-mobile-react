import { useState } from "react";

const storageKey = "maple-react-projects-zh-CN";
const draftKey = "maple-react-project-draft-zh-CN";
const favoritesKey = "maple-react-project-favorites-zh-CN";
const categories = { engineering: "研发", design: "设计", operations: "运营", uncategorized: "未分类" };
type Category = keyof typeof categories;
const categoryNames = Object.keys(categories) as Category[];
const taskLabels = { requirements: "核对需求", delivery: "完成交付", acceptance: "确认验收" };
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
  { id: "sample-1", startDate: "2026-12-01", dueDate: "2026-12-13", category: "engineering", name: "站点运维", owner: "林慧", plan: "巡检设备", budget: "1200", status: "active", archived: false },
  { id: "sample-2", startDate: "2026-12-01", dueDate: "2026-12-07", category: "design", name: "出库流程", owner: "苏雅", plan: "更新交接清单", budget: "850", status: "done", archived: false },
  { id: "sample-3", startDate: "2026-12-01", dueDate: "2026-12-18", category: "operations", name: "运输台账", owner: "周楠", plan: "核对运输单据", budget: "750", status: "active", archived: false },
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
  if (event.action === "created") return "已创建项目";
  if (event.action === "delivered") return "已交付项目";
  if (event.action === "archive") return "已归档项目";
  if (event.action === "restore") return "已恢复项目";
  if (event.action === "edit") return "已更新项目资料";
  if (event.action === "note") return event.text;
  if (event.text && Object.hasOwn(taskLabels, event.text)) {
    return (event.action === "complete" ? "已完成：" : "已重新打开：") +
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
      setError("无法保存交付，请检查浏览器存储。");
      return;
    }
    setProjects(next);
    setError("");
    setNotice(project.name + "已交付。");
  }

  function reset() {
    try {
      for (const key of [storageKey, draftKey, favoritesKey]) sessionStorage.removeItem(key);
    } catch {
      setError("无法重置工作台，请检查浏览器存储。");
      return;
    }
    setProjects(samples);
    setScope("all");
    setSelected(undefined);
    setConfirmReset(false);
    setError("");
    setNotice("已还原示例工作台。");
  }

  function openProject(project: Project) {
    return detailHref
      ? <a data-docs-link href={detailHref(project.id)} aria-label={"打开项目：" + project.name}>打开项目</a>
      : <MpButton aria-expanded={selected === project.id}
          aria-label={"打开项目：" + project.name}
          onClick={() => setSelected(current => current === project.id ? undefined : project.id)}>打开项目</MpButton>;
  }

  return (
    <section aria-label="项目工作台" style={stack}>
      <div style={actions}>
        {confirmReset ? <>
          <span>还原示例数据并清除当前标签页的项目、草稿和收藏？</span>
          <MpButton status="danger" onClick={reset}>确认重置工作台</MpButton>
          <MpButton onClick={() => setConfirmReset(false)}>取消</MpButton>
        </> : <MpButton onClick={() => setConfirmReset(true)}>重置工作台</MpButton>}
      </div>
      <MpCard title="概览" headingLevel={2}>
        <div style={stack}>
          <label>业务范围{" "}
            <select value={scope} onChange={event => {
              const value = event.target.value;
              if (value === "all" || isCategory(value)) setScope(value);
              setSelected(undefined);
              setNotice("");
            }}>
              <option value="all">全部类型</option>
              {categoryNames.map(key => <option key={key} value={key}>{categories[key]}</option>)}
            </select>
          </label>
          <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 130px), 1fr))" }}>
            <MpStatistic title="范围内项目" value={visible.length} />
            <MpStatistic title="已交付项目" value={delivered} />
            <MpStatistic title="预算（元）" value={budget} precision={2} showGroupSeparator />
            <MpStatistic title="完成率" value={percent(delivered, visible.length)} suffix="%" />
          </div>
        </div>
      </MpCard>
      <div style={cardGrid}>
        <MpCard title="我的待办" headingLevel={2}>
          <div style={stack}>
            {tasks.map(project => (
              <MpCard key={project.id} title={project.name} subtitle={project.owner} headingLevel={3} footer={<div style={actions}>
                {openProject(project)}
                <MpButton onClick={() => deliver(project.id)} aria-label={"标记交付：" + project.name}>标记交付</MpButton>
              </div>}>
                {project.dueDate && <p>到期日{" "}<time dateTime={project.dueDate}>{project.dueDate}</time></p>}
                <MpProgress aria-label={"交付进度：" + project.name}
                  percent={percent(new Set(project.completed ?? []).size, taskIds.length)} />
                {selected === project.id && <p>{project.plan}</p>}
              </MpCard>
            ))}
            {tasks.length === 0 && <p>{visible.length ? "该范围内的项目均已交付。" : "该范围内暂无项目。"}</p>}
          </div>
        </MpCard>
        <div style={stack}>
          <MpCard title="按类型查看交付" headingLevel={2}>
            {categoryNames.map(category => {
              const total = active.filter(project => project.category === category);
              const count = total.filter(project => project.status === "done").length;
              return <div key={category}>
                <p>{categories[category]} · {count} / {total.length}</p>
                <MpProgress aria-label={categories[category]} percent={percent(count, total.length)} />
              </div>;
            })}
          </MpCard>
          <MpCard title="最近动态" headingLevel={2}>
            {events.length ? <ul>{events.map(({ project, event }, index) => (
              <li key={project.id + "-" + index}>
                {event.at !== undefined && <>{new Date(event.at).toLocaleString("zh-CN")}{" · "}</>}
                <span>{project.name}{" · "}{activityText(event)}</span>
                {" "}{openProject(project)}
                {selected === project.id && <p>{project.plan}</p>}
              </li>
            ))}</ul> : <p>暂无动态。</p>}
          </MpCard>
        </div>
      </div>
      <p role="status">{notice}</p>
      {error && <p role="alert">{error}</p>}
    </section>
  );
}
