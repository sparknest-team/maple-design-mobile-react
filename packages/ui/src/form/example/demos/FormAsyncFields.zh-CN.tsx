import { useEffect, useId, useMemo, useRef, useState, type CSSProperties } from "react";
import type { FormInstance, FormRule } from "@maple-design/ui-react/form";

interface PendingFieldTask {
  field: "name" | "code";
  value: unknown;
  resolve: (result: true | string) => void;
}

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

export default function FormAsyncFields() {
  const formRef = useRef<FormInstance>(null);
  const id = useId();
  const [model, setModel] = useState({ name: "", code: "" });
  const pendingRef = useRef<PendingFieldTask[]>([]);
  const [pendingCounts, setPendingCounts] = useState({ name: 0, code: 0 });
  const [submissions, setSubmissions] = useState(0);
  const [submittedResult, setSubmittedResult] = useState("-");
  const [result, setResult] = useState("尚未校验");
  const runRef = useRef(0);

  function syncPending() {
    setPendingCounts({
      name: pendingRef.current.filter((item) => item.field === "name").length,
      code: pendingRef.current.filter((item) => item.field === "code").length,
    });
  }

  const nameRules = useMemo<FormRule[]>(
    () => [
      (value) =>
        new Promise<true | string>((resolve) => {
          pendingRef.current.push({ field: "name", value, resolve });
          syncPending();
        }),
    ],
    [],
  );

  const codeRules = useMemo<FormRule[]>(
    () => [
      (value) =>
        new Promise<true | string>((resolve) => {
          pendingRef.current.push({ field: "code", value, resolve });
          syncPending();
        }),
    ],
    [],
  );

  useEffect(
    () => () => {
      runRef.current++;
      pendingRef.current.splice(0).forEach((task) => task.resolve(true));
    },
    [],
  );

  async function validate() {
    const current = ++runRef.current;
    setResult("校验中");
    const errors = await formRef.current?.validate();
    if (current === runRef.current) {
      setResult(errors ? "未通过" : "通过");
    }
  }

  function complete(field: "name" | "code", latest = false) {
    const indices = pendingRef.current
      .map((item, index) => (item.field === field ? index : -1))
      .filter((index) => index >= 0);
    const targetIndex = latest ? indices.at(-1) : indices[0];
    if (targetIndex === undefined) return;
    const [task] = pendingRef.current.splice(targetIndex, 1);
    syncPending();
    if (!task) return;
    task.resolve(
      task.value === (field === "name" ? "admin" : "1234")
        ? true
        : field === "name"
          ? "用户名必须是 admin"
          : "代码必须是 1234",
    );
  }

  function reset() {
    runRef.current++;
    formRef.current?.resetFields();
    setResult("已重置");
  }

  function clear() {
    runRef.current++;
    formRef.current?.clearValidate();
    setResult("已清空");
  }

  function serverError() {
    runRef.current++;
    formRef.current?.setFields({ name: { status: "danger", message: "模拟服务端拒绝" } });
    setResult("服务端错误");
  }

  const { name: namePending, code: codePending } = pendingCounts;

  return (
    <section>
      <p>两个独立本地 Promise 规则分别接受 admin 和 1234；手动返回各字段，不访问网络。</p>
      <MpForm
        ref={formRef}
        editMode="direct"
        model={model}
        onModelChange={(next) =>
          setModel({
            name: String(next.name ?? ""),
            code: String(next.code ?? ""),
          })
        }
        onSubmit={({ errors }) => {
          setSubmissions((prev) => prev + 1);
          setSubmittedResult(errors ? "未通过" : "通过");
        }}
      >
        <MpFormItem
          field="name"
          label="用户名"
          htmlFor={`${id}-name`}
          rules={nameRules}
          validateTrigger={[]}
          feedback
        >
          <MpInput
            id={`${id}-name`}
            value={model.name}
            editMode="direct"
            onValueChange={(v) => setModel((prev) => ({ ...prev, name: v ?? "" }))}
          />
        </MpFormItem>
        <MpFormItem
          field="code"
          label="代码"
          htmlFor={`${id}-code`}
          rules={codeRules}
          validateTrigger={[]}
          feedback
        >
          <MpInput
            id={`${id}-code`}
            value={model.code}
            editMode="direct"
            onValueChange={(v) => setModel((prev) => ({ ...prev, code: v ?? "" }))}
          />
        </MpFormItem>
        <MpButton htmlType="submit">原生异步提交</MpButton>
      </MpForm>
      <MpSpace wrap style={{ marginTop: 12 }}>
        <MpButton htmlType="button" onClick={clear}>
          清空校验
        </MpButton>
        <MpButton htmlType="button" onClick={serverError}>
          写入服务端错误
        </MpButton>
      </MpSpace>
      <p>
        原生提交：{submissions}；结果：{submittedResult}
      </p>
      <MpSpace wrap>
        <MpButton onClick={() => void validate()}>校验两个字段</MpButton>
        <MpButton disabled={!namePending} onClick={() => complete("name")}>
          返回用户名结果
        </MpButton>
        <MpButton disabled={!codePending} onClick={() => complete("code")}>
          返回代码结果
        </MpButton>
        <MpButton disabled={!namePending} onClick={() => complete("name", true)}>
          返回最新用户名结果
        </MpButton>
        <MpButton disabled={!codePending} onClick={() => complete("code", true)}>
          返回最新代码结果
        </MpButton>
        <MpButton onClick={reset}>重置两个字段</MpButton>
      </MpSpace>
      <p role="status">
        结果：{result}；用户名等待：{namePending}；代码等待：{codePending}
      </p>
      <pre style={outputStyle}>{JSON.stringify(model, null, 2)}</pre>
    </section>
  );
}
