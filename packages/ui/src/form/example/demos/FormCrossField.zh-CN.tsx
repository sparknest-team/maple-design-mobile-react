import { useEffect, useId, useMemo, useRef, useState, type CSSProperties } from "react";
import type { FormInstance, FormRule } from "@maple-design/ui-react/form";

const outputStyle: CSSProperties = {
  boxSizing: "border-box",
  width: "100%",
  margin: "8px 0 0",
  padding: 12,
  whiteSpace: "pre-wrap",
  overflowWrap: "anywhere",
  borderRadius: 6,
  background: "var(--mp-sys-color-surface-muted)",
  color: "var(--mp-sys-color-content-secondary)",
  fontSize: 12,
  lineHeight: 1.6,
};

const sourceRules: FormRule[] = [(value) => Boolean(value) || "请输入源代码"];

export default function FormCrossField() {
  const formRef = useRef<FormInstance>(null);
  const id = useId();
  const [model, setModel] = useState({ source: "", confirmation: "" });
  const sourceRef = useRef(model.source);
  const [result, setResult] = useState("尚未提交");
  const [submissions, setSubmissions] = useState(0);
  const [snapshot, setSnapshot] = useState("");
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(paused);
  useEffect(() => {
    sourceRef.current = model.source;
  }, [model.source]);
  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);
  const pendingRef = useRef<(() => void)[]>([]);
  const [pendingCount, setPendingCount] = useState(0);
  const epochRef = useRef(0);

  function cleanup() {
    epochRef.current++;
    const tasks = pendingRef.current.splice(0);
    setPendingCount(0);
    tasks.forEach((resolve) => resolve());
  }

  useEffect(() => () => cleanup(), []);

  function complete() {
    const resolve = pendingRef.current.shift();
    setPendingCount(pendingRef.current.length);
    resolve?.();
  }

  const confirmationRules = useMemo<FormRule[]>(
    () => [
      async (value) => {
        if (pausedRef.current) {
          await new Promise<void>((resolve) => {
            pendingRef.current.push(resolve);
            setPendingCount(pendingRef.current.length);
          });
        }
        return (Boolean(value) && value === sourceRef.current) || "两次代码须相同且不能为空";
      },
    ],
    [],
  );

  async function validateConfirmation() {
    const current = ++epochRef.current;
    const errors = await formRef.current?.validateField("confirmation");
    if (current === epochRef.current) {
      setResult(errors ? "确认值未通过" : "确认值通过");
    }
  }

  return (
    <section>
      <p>仅使用本地合成代码。校验时确认值比较当前源代码；修改源代码不自动复验依赖字段。</p>
      <MpForm
        ref={formRef}
        editMode="direct"
        model={model}
        onModelChange={(next) =>
          setModel({
            source: String(next.source ?? ""),
            confirmation: String(next.confirmation ?? ""),
          })
        }
        onSubmit={({ errors, values }) => {
          setSubmissions((prev) => prev + 1);
          setResult(errors ? "未通过" : "通过");
          setSnapshot(JSON.stringify(values));
        }}
        onReset={() => {
          cleanup();
          setResult("已重置");
          setSnapshot("");
        }}
      >
        <MpFormItem
          field="source"
          label="源代码"
          htmlFor={`${id}-source`}
          rules={sourceRules}
          validateTrigger={[]}
          feedback
        >
          <MpInput
            id={`${id}-source`}
            value={model.source}
            editMode="direct"
            onValueChange={(v) => setModel((prev) => ({ ...prev, source: v ?? "" }))}
          />
        </MpFormItem>
        <MpFormItem
          field="confirmation"
          label="确认代码"
          htmlFor={`${id}-confirmation`}
          rules={confirmationRules}
          validateTrigger={[]}
          feedback
        >
          <MpInput
            id={`${id}-confirmation`}
            value={model.confirmation}
            editMode="direct"
            onValueChange={(v) => setModel((prev) => ({ ...prev, confirmation: v ?? "" }))}
          />
        </MpFormItem>
        <MpSpace wrap>
          <MpButton htmlType="submit">提交代码</MpButton>
          <MpButton onClick={() => void validateConfirmation()}>只校验确认值</MpButton>
          <MpButton htmlType="reset">重置代码</MpButton>
        </MpSpace>
      </MpForm>
      <p role="status">
        结果：{result}；提交次数：{submissions}
      </p>
      <MpSpace wrap align="center">
        <MpCheckbox checked={paused} onValueChange={(next) => setPaused(next === true)}>
          暂停跨字段校验
        </MpCheckbox>
        <MpButton htmlType="button" disabled={!pendingCount} onClick={complete}>
          返回跨字段结果
        </MpButton>
      </MpSpace>
      <p>等待：{pendingCount}</p>
      <pre style={outputStyle}>模型：{JSON.stringify(model)}</pre>
      <pre style={outputStyle}>上次提交值：{snapshot || "-"}</pre>
    </section>
  );
}
