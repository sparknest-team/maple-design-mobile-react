import { useState } from "react";

const projectsKey = "maple-react-projects-zh-CN";
const options = {
  success: "操作成功",
  "500": "服务异常",
  "403": "无权访问",
  "404": "项目不存在",
  empty: "无项目",
} as const;
type Status = keyof typeof options;
const optionOrder: Status[] = ["success", "500", "403", "404", "empty"];
type Project = { id: string; name: string };
const samples: Project[] = [
  { id: "sample-1", name: "站点运维" },
  { id: "sample-2", name: "出库流程" },
  { id: "sample-3", name: "运输台账" },
];
type Links = { dashboardHref?: string; listHref?: string; formHref?: string; detailHref?: (id: string) => string };
const actions = { display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" } as const;

function isStatus(value: string | null): value is Status {
  return value !== null && Object.hasOwn(options, value);
}

function isProject(value: unknown): value is Project {
  return typeof value === "object" && value !== null &&
    "id" in value && typeof value.id === "string" && "name" in value && typeof value.name === "string";
}

function readProjects(): Project[] {
  try {
    const saved: unknown = JSON.parse(sessionStorage.getItem(projectsKey) ?? "[]");
    return Array.isArray(saved) ? saved.filter(isProject) : [];
  } catch {
    return [];
  }
}

const messages = {
  "500": ["保存失败", "此处模拟临时服务异常。重试后继续操作。"],
  "403": ["访问受限", "此处模拟访问受限，请返回团队工作台。"],
  "404": ["项目不存在", "请从项目列表选择项目并打开当前详情。"],
  empty: ["暂无项目", "新建申请以创建项目和交付清单。"],
} as const;

export default function ProjectResult({ dashboardHref, listHref, formHref, detailHref }: Links = {}) {
  const [projects] = useState(readProjects);
  const [query] = useState(() => new URLSearchParams(typeof window === "undefined" ? "" : window.location.search));
  const projectId = query.get("project");
  const project = projectId
    ? projects.find(item => item.id === projectId) ?? samples.find(item => item.id === projectId)
    : projects.filter(item => !samples.some(sample => sample.id === item.id)).at(-1);
  const [state, setState] = useState<Status>(() => {
    const requested = query.get("state");
    if (isStatus(requested) && requested !== "success") return requested;
    return projectId && !project ? "404" : "success";
  });
  const [retries, setRetries] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [title, description] = state === "success"
    ? [options.success, project ? project.name : "返回项目列表或发起新申请。"]
    : messages[state];

  return (
    <section aria-label="项目结果" style={{ display: "grid", gap: 16 }}>
      <MpCard>
        <label>
          选择预览结果{" "}
          <select value={state} onChange={event => {
            const next = event.target.value;
            if (isStatus(next)) setState(next);
            setExpanded(false);
            setRetries(0);
          }}>
            {optionOrder.map(value => <option key={value} value={value}>{options[value]}</option>)}
          </select>
        </label>
      </MpCard>
      <MpCard>
        <MpResult status={state} title={title} subtitle={description} extra={
          <div style={actions}>
            {state === "500" && <MpButton status="primary" onClick={() => {
              setRetries(count => count + 1);
              setState(projectId && !project ? "404" : "success");
            }}>重试</MpButton>}
            {state === "success" && project && (detailHref
              ? <a data-docs-link href={detailHref(project.id)}>打开项目</a>
              : <MpButton aria-expanded={expanded} onClick={() => setExpanded(current => !current)}>打开项目</MpButton>)}
            {state === "403" && dashboardHref && <a data-docs-link href={dashboardHref}>返回团队工作台</a>}
            {state !== "500" && listHref && <a data-docs-link href={listHref}>返回项目列表</a>}
            {(state === "empty" || state === "success") && formHref &&
              <a data-docs-link href={formHref}>新建项目申请</a>}
          </div>
        } />
        {state === "success" && expanded && project && (
          <dl>
            <dt>项目编号</dt><dd>{project.id}</dd>
            <dt>项目名称</dt><dd>{project.name}</dd>
          </dl>
        )}
      </MpCard>
      <p role="status">{retries > 0 && (state === "404" ? "重试已完成，但没有找到该项目。" : `第 ${retries} 次重试成功。`)}</p>
    </section>
  );
}
