import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { FormInstance, FormRules } from "@maple-design/ui-react/form";

type SaveScenario = "success" | "failure" | "reset" | "disabled" | "readonly";

const choices = [
  { value: "dev", label: "研发" },
  { value: "design", label: "设计" },
];

const scenarios = [
  { value: "success", label: "保存成功" },
  { value: "failure", label: "保存失败，保留草稿" },
  { value: "reset", label: "等待期间重置表单" },
  { value: "disabled", label: "等待期间设为禁用" },
  { value: "readonly", label: "等待期间设为只读" },
];

const rules: FormRules = { title: [(value) => Boolean(value) || "名称必填"] };

const outputStyle: CSSProperties = {
  boxSizing: "border-box",
  width: "100%",
  margin: 0,
  padding: 12,
  whiteSpace: "pre-wrap",
  overflowWrap: "anywhere",
  borderRadius: 6,
  background: "var(--mp-sys-color-surface-muted)",
  color: "var(--mp-sys-color-content-secondary)",
  fontSize: 12,
  lineHeight: 1.6,
};

export default function FormPresentationState() {
  const formRef = useRef<FormInstance>(null);
  const [disabled, setDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const [model, setModel] = useState({ title: "原名称", note: "原备注", department: "dev" });
  const [scenario, setScenario] = useState<SaveScenario>("success");
  const scenarioRef = useRef(scenario);
  useEffect(() => {
    scenarioRef.current = scenario;
  }, [scenario]);
  const pendingRef = useRef<{ finish: (error: boolean, aborted?: boolean) => void } | undefined>(undefined);
  const [result, setResult] = useState("尚未保存");

  useEffect(() => () => pendingRef.current?.finish(false, true), []);

  function save(_payload: unknown, _done: (allowed?: boolean) => void, { signal }: { signal: AbortSignal }) {
    return new Promise<boolean | undefined>((resolve, reject) => {
      let timerId: ReturnType<typeof setTimeout> | undefined;
      let settled = false;
      const task = {
        finish(error: boolean, aborted = false) {
          if (settled) return;
          settled = true;
          if (timerId !== undefined) clearTimeout(timerId);
          signal.removeEventListener("abort", abort);
          if (pendingRef.current === task) pendingRef.current = undefined;
          setResult(aborted ? "保存已取消，旧结果不会提交" : error ? "保存失败，保留草稿" : "保存成功");
          if (error) {
            reject(new Error("模拟保存失败，请重试"));
          } else {
            resolve(aborted ? false : undefined);
          }
        },
      };
      const abort = () => task.finish(false, true);
      if (signal.aborted) {
        abort();
        return;
      }
      signal.addEventListener("abort", abort, { once: true });
      pendingRef.current = task;
      setResult("模拟保存中（1.2 秒）");
      timerId = setTimeout(() => {
        const currentScenario = scenarioRef.current;
        if (currentScenario === "reset") {
          formRef.current?.resetFields();
        } else if (currentScenario === "disabled") {
          setDisabled(true);
        } else if (currentScenario === "readonly") {
          setReadOnly(true);
        } else {
          task.finish(currentScenario === "failure");
        }
      }, 1200);
    });
  }

  return (
    <MpSpace direction="column" align="stretch" size={16}>
      <MpFormItem layout="vertical" size="sm" label="异步保存场景">
        <MpRadioGroup
          value={scenario}
          aria-label="异步保存场景"
          options={scenarios}
          variant="enclosed"
          size="sm"
          editMode="direct"
          onValueChange={(v) => {
            if (v === "success" || v === "failure" || v === "reset" || v === "disabled" || v === "readonly") {
              setScenario(v);
            }
          }}
        />
      </MpFormItem>
      <MpCheckbox checked={disabled} editMode="direct" onValueChange={(v) => setDisabled(v === true)}>
        禁用状态示例
      </MpCheckbox>
      <MpCheckbox checked={readOnly} editMode="direct" onValueChange={(v) => setReadOnly(v === true)}>
        只读状态示例
      </MpCheckbox>
      <p style={{ margin: 0 }}>
        编辑名称、备注或部门并保存，模拟等待 1.2 秒。选择保存结果，或在等待时禁用、只读、重置，观察草稿是否提交。
      </p>
      <MpForm
        ref={formRef}
        model={model}
        editMode="popup"
        disabled={disabled}
        readOnly={readOnly}
        rules={rules}
        onModelChange={(next) =>
          setModel({
            title: String(next.title ?? ""),
            note: String(next.note ?? ""),
            department: String(next.department ?? ""),
          })
        }
      >
        <MpFormItem field="title" label="事务名称">
          <MpInput
            value={model.title}
            beforeCommit={save}
            onValueChange={(v) => setModel((prev) => ({ ...prev, title: v ?? "" }))}
          />
        </MpFormItem>
        <MpFormItem field="note" label="事务备注">
          <MpTextarea
            value={model.note}
            beforeCommit={save}
            onValueChange={(v) => setModel((prev) => ({ ...prev, note: v ?? "" }))}
          />
        </MpFormItem>
        <MpFormItem field="department" label="事务部门">
          <MpSelect
            value={model.department}
            options={choices}
            filterable
            beforeCommit={save}
            onValueChange={(v) =>
              setModel((prev) => ({ ...prev, department: typeof v === "string" ? v : "" }))
            }
          />
        </MpFormItem>
      </MpForm>
      <MpSpace>
        <MpButton onClick={() => formRef.current?.resetFields()}>重置状态示例</MpButton>
      </MpSpace>
      <p role="status" aria-label="事务保存状态" style={{ margin: 0 }}>
        {result}
      </p>
      <pre aria-label="事务当前模型" style={outputStyle}>
        {JSON.stringify(model)}
      </pre>
    </MpSpace>
  );
}
