import { useEffect, useId, useMemo, useRef, useState, type CSSProperties } from "react";
import type { FormInstance, FormRule } from "@maple-design/ui-react/form";

interface ValidationRequest {
  value: unknown;
  resolve: (error?: string) => void;
}

const outputStyle: CSSProperties = {
  boxSizing: "border-box",
  width: "100%",
  maxHeight: 240,
  margin: 0,
  padding: 12,
  overflow: "auto",
  whiteSpace: "pre-wrap",
  overflowWrap: "anywhere",
  borderRadius: 6,
  background: "var(--mp-sys-color-surface-muted)",
  color: "var(--mp-sys-color-content-secondary)",
  fontSize: 12,
  lineHeight: 1.6,
};

export default function FormAsyncRace() {
  const inputId = useId();
  const form = useRef<FormInstance>(null);
  const requests = useRef<ValidationRequest[]>([]);
  const lastRun = useRef(0);
  const [model, setModel] = useState({ name: "" });
  const [pending, setPending] = useState(0);
  const [disabled, setDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const [mounted, setMounted] = useState(true);
  const [checked, setChecked] = useState("");
  const [result, setResult] = useState("尚未校验");

  const rule = useMemo<FormRule>(() => value => new Promise<true | string>(resolve => {
    requests.current.push({ value, resolve: error => resolve(error ?? true) });
    setPending(requests.current.length);
  }), []);

  useEffect(() => () => {
    lastRun.current++;
    requests.current.splice(0).forEach(request => request.resolve());
  }, []);

  async function validate(all: boolean) {
    const instance = form.current;
    if (!instance) return;
    const run = ++lastRun.current;
    setChecked(model.name);
    setResult("校验中");
    const errors = await (all ? instance.validate() : instance.validateField("name"));
    if (run === lastRun.current) setResult(errors ? "未通过" : "通过");
  }

  function complete(newest: boolean) {
    const request = newest ? requests.current.pop() : requests.current.shift();
    if (!request) return;
    setPending(requests.current.length);
    request.resolve(request.value === "admin" ? undefined : "用户名必须是 admin");
  }

  return (
    <section aria-label="异步校验的结果顺序">
      <p>本地规则只接受 admin。用两个不同的用户名发起校验，再先返回较新的结果。</p>
      <MpForm ref={form} model={model} layout="vertical" editMode="direct" disabled={disabled} readOnly={readOnly}
        onModelChange={next => setModel({ name: String(next.name ?? "") })}>
        {mounted && <MpForm.Item field="name" label="用户名" htmlFor={inputId} rules={rule} validateTrigger={[]} feedback>
          <MpInput id={inputId} value={model.name} placeholder="请输入 admin"
            onValueChange={name => setModel({ name: name ?? "" })}/>
        </MpForm.Item>}
      </MpForm>
      <MpSpace wrap style={{ marginBlockEnd: 12 }}>
        <MpCheckbox checked={disabled} editMode="direct" onValueChange={v => setDisabled(v === true)}>禁用表单</MpCheckbox>
        <MpCheckbox checked={readOnly} editMode="direct" onValueChange={v => setReadOnly(v === true)}>表单只读</MpCheckbox>
        <MpCheckbox checked={mounted} editMode="direct" onValueChange={v => setMounted(v === true)}>挂载用户名字段</MpCheckbox>
      </MpSpace>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        <MpButton disabled={!mounted} onClick={() => void validate(false)}>校验用户名</MpButton>
        <MpButton disabled={!mounted} onClick={() => void validate(true)}>校验整表</MpButton>
        <MpButton disabled={!pending} onClick={() => complete(false)}>返回最早结果</MpButton>
        <MpButton disabled={!pending} onClick={() => complete(true)}>返回最新结果</MpButton>
        <MpButton disabled={!mounted} onClick={() => {
          lastRun.current++;
          form.current?.setFields({ name: { status: "danger", message: "服务端拒绝了这个用户名" } });
          setResult("已写入服务端错误");
        }}>写入服务端错误</MpButton>
        <MpButton onClick={() => {
          lastRun.current++;
          form.current?.clearValidate();
          setResult("已清空校验");
        }}>清空校验</MpButton>
        <MpButton onClick={() => {
          lastRun.current++;
          form.current?.resetFields();
          setChecked("");
          setResult("已重置表单");
        }}>重置表单</MpButton>
      </div>
      <p role="status">校验结果 {result} · 等待结果 {pending}</p>
      <p>上次校验值 {checked || "（空）"}</p>
      <pre style={outputStyle}>{JSON.stringify(model, null, 2)}</pre>
    </section>
  );
}
