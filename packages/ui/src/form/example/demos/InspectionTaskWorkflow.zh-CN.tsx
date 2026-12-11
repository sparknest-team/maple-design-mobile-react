import { useEffect, useRef, useState } from "react";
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

  useEffect(() => () => {
    if (timer.current === undefined) return;
    clearTimeout(timer.current);
    timer.current = undefined;
    setBusy(false);
  }, []);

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
    <section aria-label="巡检任务流程" style={{ display: "grid", gap: 12 }}>
      <ol style={{ display: "flex", flexWrap: "wrap", gap: "6px 24px" }}>
        <li aria-current={stage === "edit" ? "step" : undefined}>填写与校验</li>
        <li aria-current={stage === "review" ? "step" : undefined}>预览与提交</li>
        <li aria-current={stage === "saved" ? "step" : undefined}>已提交记录</li>
      </ol>
      {stage === "edit" && (
        <MpForm aria-label="巡检任务" ref={form} layout="vertical" model={task}
          onSubmitFailed={() => setMessage("请填写必填项后再提交。")}
          onSubmitSuccess={() => { setRetry(false); setStage("review"); setMessage("保存前请核对任务信息。"); }}>
          <MpForm.Item field="title" label="任务名称" rules={titleRule} feedback>
            <MpInput editMode="direct" value={task.title}
              onValueChange={title => setTask(previous => ({ ...previous, title: title ?? "" }))} />
          </MpForm.Item>
          <MpForm.Item field="department" label="负责部门">
            <MpSelect editMode="popup" options={departments} value={task.department}
              onValueChange={department => {
                if (typeof department === "string") setTask(previous => ({ ...previous, department }));
              }} />
          </MpForm.Item>
          <MpForm.Item field="priority" label="任务优先级">
            <MpSelect editMode="popup" options={priorities} value={task.priority}
              onValueChange={priority => {
                if (typeof priority === "string") setTask(previous => ({ ...previous, priority }));
              }} />
          </MpForm.Item>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <MpButton htmlType="submit" status="primary">校验并预览</MpButton>
            <MpButton onClick={fill}>填入示例数据</MpButton>
          </div>
        </MpForm>
      )}
      {stage === "review" && (
        <section aria-label="确认巡检任务">
          <h4>确认巡检任务</h4>
          <dl>
            <dt>任务名称</dt><dd>{task.title}</dd>
            <dt>负责部门</dt><dd>{departments.find(option => option.value === task.department)?.label}</dd>
            <dt>任务优先级</dt><dd>{priorities.find(option => option.value === task.priority)?.label}</dd>
          </dl>
          <MpCheckbox checked={failNext} disabled={busy} onValueChange={value => setFailNext(value === true)}>
            模拟下次保存失败
          </MpCheckbox>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <MpButton status="primary" loading={busy} disabled={busy} onClick={save}>
              {retry ? "重试提交" : "确认提交"}
            </MpButton>
            <MpButton disabled={busy} onClick={() => { setStage("edit"); setMessage(""); }}>返回编辑</MpButton>
          </div>
        </section>
      )}
      {stage === "saved" && <div>
        <h4>任务已创建</h4>
        <p>{saved?.title}</p>
        <MpButton onClick={() => { setStage("edit"); setMessage(""); }}>继续编辑</MpButton>
      </div>}
      <p role="status">{busy ? "正在本地保存…" : message}</p>
      <details>
        <summary>查看已提交记录</summary>
        <pre style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>
          {saved ? JSON.stringify(saved, null, 2) : "还没有提交记录。"}
        </pre>
      </details>
      <div><MpButton onClick={reset}>重置流程</MpButton></div>
    </section>
  );
}
