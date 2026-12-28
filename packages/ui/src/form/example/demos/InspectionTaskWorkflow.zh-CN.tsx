import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { FormInstance } from "@maple-design/ui-react/form";

const emptyTask = () => ({ title: "", department: "ops", priority: "normal" });
const departments = [
  { value: "ops", label: "运营部" },
  { value: "engineering", label: "研发部" },
  { value: "design", label: "设计部" },
];
const priorities = [
  { value: "normal", label: "普通" },
  { value: "urgent", label: "紧急" },
];
const titleRule = (value: unknown) => (typeof value === "string" && !!value.trim()) || "请输入任务名称。";

const stepBaseStyle: CSSProperties = {
  padding: "8px 12px",
  borderRadius: 8,
  background: "var(--mp-sys-color-surface-muted)",
};

const activeStepStyle: CSSProperties = {
  ...stepBaseStyle,
  color: "var(--mp-sys-color-content-brand)",
  fontWeight: 700,
};

export default function InspectionTaskWorkflow() {
  const [task, setTask] = useState(emptyTask);
  const [saved, setSaved] = useState<ReturnType<typeof emptyTask>>();
  const [stage, setStage] = useState<"edit" | "review" | "saved">("edit");
  const [message, setMessage] = useState("填写任务名称后预览提交信息。");
  const [busy, setBusy] = useState(false);
  const [failNext, setFailNext] = useState(false);
  const [retry, setRetry] = useState(false);
  const form = useRef<FormInstance>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(
    () => () => {
      if (timer.current === undefined) return;
      clearTimeout(timer.current);
      timer.current = undefined;
      setBusy(false);
    },
    [],
  );

  function fill() {
    setTask({ title: "巡检展厅设备", department: "ops", priority: "urgent" });
    form.current?.clearValidate();
    setMessage("");
  }

  function save() {
    if (timer.current !== undefined) return;
    const record = { ...task };
    const shouldFail = failNext;
    setFailNext(false);
    setBusy(true);
    timer.current = setTimeout(() => {
      timer.current = undefined;
      setBusy(false);
      if (shouldFail) {
        setRetry(true);
        setMessage("保存失败，草稿已保留。");
        return;
      }
      setRetry(false);
      setSaved(record);
      setStage("saved");
      setMessage("任务记录已创建。");
    }, 500);
  }

  function reset() {
    clearTimeout(timer.current);
    timer.current = undefined;
    setTask(emptyTask());
    setSaved(undefined);
    setStage("edit");
    setBusy(false);
    setFailNext(false);
    setRetry(false);
    setMessage("流程已重置。");
    form.current?.clearValidate();
  }

  return (
    <section aria-label="巡检任务流程" style={{ display: "grid", gap: 12, width: "100%", minWidth: 0 }}>
      <ol style={{ display: "flex", flexWrap: "wrap", gap: 12, listStyle: "none", padding: 0, margin: 0 }}>
        <li aria-current={stage === "edit" ? "step" : undefined} style={stage === "edit" ? activeStepStyle : stepBaseStyle}>
          填写与校验
        </li>
        <li aria-current={stage === "review" ? "step" : undefined} style={stage === "review" ? activeStepStyle : stepBaseStyle}>
          预览与提交
        </li>
        <li aria-current={stage === "saved" ? "step" : undefined} style={stage === "saved" ? activeStepStyle : stepBaseStyle}>
          已提交记录
        </li>
      </ol>
      {stage === "edit" && (
        <MpForm
          aria-label="巡检任务"
          ref={form}
          layout="vertical"
          model={task}
          onSubmitFailed={() => setMessage("请填写必填项后再提交。")}
          onSubmitSuccess={() => {
            setRetry(false);
            setStage("review");
            setMessage("保存前请核对任务信息。");
          }}
        >
          <MpForm.Item field="title" label="任务名称" rules={titleRule} feedback>
            <MpInput
              editMode="direct"
              value={task.title}
              onValueChange={(title) => setTask((previous) => ({ ...previous, title: title ?? "" }))}
            />
          </MpForm.Item>
          <MpForm.Item field="department" label="负责部门">
            <MpSelect
              editMode="popup"
              options={departments}
              value={task.department}
              onValueChange={(department) => {
                if (typeof department === "string") setTask((previous) => ({ ...previous, department }));
              }}
            />
          </MpForm.Item>
          <MpForm.Item field="priority" label="任务优先级">
            <MpSelect
              editMode="popup"
              options={priorities}
              value={task.priority}
              onValueChange={(priority) => {
                if (typeof priority === "string") setTask((previous) => ({ ...previous, priority }));
              }}
            />
          </MpForm.Item>
          <MpSpace wrap>
            <MpButton htmlType="submit" status="primary">
              校验并预览
            </MpButton>
            <MpButton onClick={fill}>填入示例数据</MpButton>
          </MpSpace>
        </MpForm>
      )}
      {stage === "review" && (
        <section aria-label="确认巡检任务" style={{ display: "grid", gap: 12 }}>
          <h4 style={{ margin: 0 }}>确认巡检任务</h4>
          <dl style={{ display: "grid", gridTemplateColumns: "96px 1fr", gap: 8, margin: 0 }}>
            <dt>任务名称</dt>
            <dd style={{ margin: 0, overflowWrap: "anywhere" }}>{task.title}</dd>
            <dt>负责部门</dt>
            <dd style={{ margin: 0, overflowWrap: "anywhere" }}>
              {departments.find((option) => option.value === task.department)?.label}
            </dd>
            <dt>任务优先级</dt>
            <dd style={{ margin: 0, overflowWrap: "anywhere" }}>
              {priorities.find((option) => option.value === task.priority)?.label}
            </dd>
          </dl>
          <MpCheckbox checked={failNext} disabled={busy} onValueChange={(value) => setFailNext(value === true)}>
            模拟下次保存失败
          </MpCheckbox>
          <MpSpace wrap>
            <MpButton status="primary" loading={busy} disabled={busy} onClick={save}>
              {retry ? "重试提交" : "确认提交"}
            </MpButton>
            <MpButton
              disabled={busy}
              onClick={() => {
                setStage("edit");
                setMessage("");
              }}
            >
              返回编辑
            </MpButton>
          </MpSpace>
        </section>
      )}
      {stage === "saved" && (
        <div style={{ display: "grid", gap: 8, justifyItems: "start" }}>
          <h4 style={{ margin: 0 }}>任务已创建</h4>
          <p style={{ margin: 0 }}>{saved?.title}</p>
          <MpButton
            onClick={() => {
              setStage("edit");
              setMessage("");
            }}
          >
            继续编辑
          </MpButton>
        </div>
      )}
      <p role="status" style={{ margin: 0 }}>
        {busy ? "正在本地保存…" : message}
      </p>
      <MpCollapse defaultValue={["records"]}>
        <MpCollapseItem name="records" title="查看已提交记录">
          <pre style={{ margin: 0, whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>
            {saved ? JSON.stringify(saved, null, 2) : "还没有提交记录。"}
          </pre>
        </MpCollapseItem>
      </MpCollapse>
      <div>
        <MpButton onClick={reset}>重置流程</MpButton>
      </div>
    </section>
  );
}
