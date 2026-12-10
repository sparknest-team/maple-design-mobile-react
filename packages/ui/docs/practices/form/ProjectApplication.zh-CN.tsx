import { useState } from "react";
import type { FormRule } from "@maple-design/ui-react/form";

const storageKey = "maple-react-project-draft-zh-CN";
const projectsKey = "maple-react-projects-zh-CN";
const categories = { engineering: "研发", design: "设计", operations: "运营", uncategorized: "未分类" };
type Category = keyof typeof categories;
function isCategory(value: unknown): value is Category {
  return typeof value === "string" && Object.hasOwn(categories, value);
}
const emptyDraft = { category: "uncategorized" as Category, name: "", owner: "", plan: "", budget: "", startDate: "", dueDate: "" };
type Draft = typeof emptyDraft;
const steps = ["基础资料", "计划预算", "核对提交", "办理完成"];
const fields = {
  name: "项目名称",
  owner: "负责人",
  plan: "执行计划",
  budget: "预算金额",
};
const required: FormRule = value =>
  (typeof value === "string" && !!value.trim()) || "此项不能为空。";
const positiveBudget: FormRule = value =>
  (typeof value === "string" && /^\d+(?:\.\d{1,2})?$/.test(value.trim()) &&
    Number.isFinite(Number(value)) && Number(value) > 0) || "请输入大于零的金额，最多保留两位小数。";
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
    // 没有可读取的草稿时，从空表单开始。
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
      setNotice("草稿已保存，可在当前浏览会话恢复。");
    } catch {
      setNotice("未能保存草稿，请保留当前页面。");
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
    setNotice("已清空当前表单。");
  }

  function restoreDraft() {
    if (!saved) return;
    reset();
    setDraft(saved);
    setNotice("已恢复上次保存的草稿。");
  }

  function submit() {
    if (failNext) {
      setFailNext(false);
      setSubmissionError("模拟提交失败，资料已保留，请重试。");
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
      setSubmissionError("项目暂未保存，请检查浏览器存储后重试。");
      return;
    }
    setSubmissionError("");
    try {
      sessionStorage.removeItem(storageKey);
    } catch {
      // 浏览器拒绝访问存储时，仍可查看提交结果。
    }
    setSaved(undefined);
    setStage(3);
    setNotice("");
  }

  const formFields = stage === 0 ? (["name", "owner"] as const) : (["plan", "budget"] as const);
  const summary = (
    <dl>
      <div><dt>项目类型</dt><dd>{categories[draft.category]}</dd></div>
      {draft.startDate && <div><dt>开始日期</dt><dd><time dateTime={draft.startDate}>{draft.startDate}</time></dd></div>}
      {draft.dueDate && <div><dt>到期日</dt><dd><time dateTime={draft.dueDate}>{draft.dueDate}</time></dd></div>}
      {(Object.keys(fields) as (keyof typeof fields)[]).map(field => (
        <div key={field}><dt>{fields[field]}</dt><dd>{draft[field].trim()}</dd></div>
      ))}
    </dl>
  );

  return (
    <section style={{ display: "grid", gap: 16 }} aria-label={"创建项目申请"}>
      <MpSteps modelValue={stage + 1} orientation="vertical" aria-label={"申请步骤"}>
        {steps.map(step => <MpSteps.Step key={step} title={step} />)}
      </MpSteps>
      {stage < 3 && (
        <div style={actions}>
          <MpButton onClick={saveDraft}>{"保存草稿"}</MpButton>
          <MpButton onClick={restoreDraft} disabled={!saved}>{"恢复草稿"}</MpButton>
          <MpButton onClick={reset}>{"清空当前表单"}</MpButton>
        </div>
      )}
      {notice && <p role="status">{notice}</p>}
      {stage < 2 && (
        <MpForm key={stage} model={draft} layout="vertical" editMode="direct"
          onSubmitSuccess={() => {
            if (stage === 1 && draft.startDate && draft.dueDate && draft.dueDate < draft.startDate) {
              setScheduleError("到期日必须等于或晚于开始日期。");
              return;
            }
            setScheduleError("");
            setStage(stage + 1);
            setNotice("");
          }}>
          {stage === 0 && <label>项目类型{" "}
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
            <label key={field}>{field === "startDate" ? "开始日期" : "到期日"}{" "}
              <input type="date" value={draft[field]} onChange={event => {
                const value = event.target.value;
                setDraft(current => ({ ...current, [field]: value }));
                setScheduleError("");
              }} />
            </label>
          ))}
          {stage === 1 && scheduleError && <p role="alert">{scheduleError}</p>}
          <div style={actions}>
            {stage === 1 && <MpButton onClick={() => setStage(0)}>{"上一步"}</MpButton>}
            <MpButton htmlType="submit" status="primary">{stage === 0 ? "下一步：计划预算" : "下一步：核对提交"}</MpButton>
          </div>
        </MpForm>
      )}
      {stage === 2 && (
        <section aria-label={"核对提交"}>
          {summary}
          {submissionError && <p role="alert">{submissionError}</p>}
          <div style={actions}>
            <label><input type="checkbox" checked={failNext} onChange={event => setFailNext(event.target.checked)} /> {"模拟下一次提交失败"}</label>
            <MpButton onClick={() => { setStage(1); setSubmissionError(""); }}>{"上一步"}</MpButton>
            <MpButton status="primary" onClick={submit}>{submissionError ? "重试提交" : "提交申请"}</MpButton>
          </div>
        </section>
      )}
      {stage === 3 && !detail && (
        <MpResult status="success" title={"项目已创建"} subtitle={draft.name.trim()}
          extra={<div style={actions}>
            <MpButton status="primary" onClick={() => setDetail(true)}>{"查看项目详情"}</MpButton>
            {resultHref && createdId && <a data-docs-link href={resultHref(createdId)}>打开提交结果</a>}
          </div>} />
      )}
      {stage === 3 && detail && (
        <section aria-label={"项目详情"}>
          <h2>{"项目详情"}</h2>
          {summary}
          <MpButton onClick={reset}>{"创建另一份申请"}</MpButton>
        </section>
      )}
    </section>
  );
}
