import { useState } from "react";

const projectsKey = "maple-react-projects-en-US";
const options = {
  success: "Success",
  "500": "Service error",
  "403": "Access denied",
  "404": "Project not found",
  empty: "No projects",
} as const;
type Status = keyof typeof options;
const optionOrder: Status[] = ["success", "500", "403", "404", "empty"];
type Project = { id: string; name: string };
const samples: Project[] = [
  { id: "sample-1", name: "Site maintenance" },
  { id: "sample-2", name: "Dispatch workflow" },
  { id: "sample-3", name: "Transport register" },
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
  "500": ["Could not save", "This example simulates a temporary failure. Retry to continue."],
  "403": ["Access restricted", "This example simulates restricted access. Return to the team dashboard."],
  "404": ["Project not found", "Choose a project from the list to open its current details."],
  empty: ["No projects yet", "Create a request to start a project with a delivery checklist."],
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
    ? [options.success, project ? project.name : "Return to the project list or start a new request."]
    : messages[state];

  return (
    <section aria-label="Project result" style={{ display: "grid", gap: 16 }}>
      <MpCard>
        <label>
          Result to preview{" "}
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
            }}>Retry</MpButton>}
            {state === "success" && project && (detailHref
              ? <a data-docs-link href={detailHref(project.id)}>Open project</a>
              : <MpButton aria-expanded={expanded} onClick={() => setExpanded(current => !current)}>Open project</MpButton>)}
            {state === "403" && dashboardHref && <a data-docs-link href={dashboardHref}>Back to dashboard</a>}
            {state !== "500" && listHref && <a data-docs-link href={listHref}>Back to project list</a>}
            {(state === "empty" || state === "success") && formHref &&
              <a data-docs-link href={formHref}>New project request</a>}
          </div>
        } />
        {state === "success" && expanded && project && (
          <dl>
            <dt>Project ID</dt><dd>{project.id}</dd>
            <dt>Project name</dt><dd>{project.name}</dd>
          </dl>
        )}
      </MpCard>
      <p role="status">{retries > 0 && (state === "404" ? "The retry completed, but the requested project could not be found." : `Retry ${retries} succeeded.`)}</p>
    </section>
  );
}
