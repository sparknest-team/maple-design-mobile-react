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
  const [result, setResult] = useState("Not validated");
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
    setResult("Validating");
    const errors = await formRef.current?.validate();
    if (current === runRef.current) {
      setResult(errors ? "Invalid" : "Valid");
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
          ? "Username must be admin"
          : "Code must be 1234",
    );
  }

  function reset() {
    runRef.current++;
    formRef.current?.resetFields();
    setResult("Reset");
  }

  function clear() {
    runRef.current++;
    formRef.current?.clearValidate();
    setResult("Cleared");
  }

  function serverError() {
    runRef.current++;
    formRef.current?.setFields({ name: { status: "danger", message: "Synthetic server rejection" } });
    setResult("Server error");
  }

  const { name: namePending, code: codePending } = pendingCounts;

  return (
    <section>
      <p>Two independent local Promise rules: admin and 1234. Resolve each field separately; no network is used.</p>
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
          setSubmittedResult(errors ? "Invalid" : "Valid");
        }}
      >
        <MpFormItem
          field="name"
          label="Username"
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
          label="Code"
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
        <MpButton htmlType="submit">Submit async form</MpButton>
      </MpForm>
      <MpSpace wrap style={{ marginTop: 12 }}>
        <MpButton htmlType="button" onClick={clear}>
          Clear validation
        </MpButton>
        <MpButton htmlType="button" onClick={serverError}>
          Set server error
        </MpButton>
      </MpSpace>
      <p>
        Native submissions: {submissions}; Result: {submittedResult}
      </p>
      <MpSpace wrap>
        <MpButton onClick={() => void validate()}>Validate both fields</MpButton>
        <MpButton disabled={!namePending} onClick={() => complete("name")}>
          Resolve username
        </MpButton>
        <MpButton disabled={!codePending} onClick={() => complete("code")}>
          Resolve code
        </MpButton>
        <MpButton disabled={!namePending} onClick={() => complete("name", true)}>
          Resolve newest username
        </MpButton>
        <MpButton disabled={!codePending} onClick={() => complete("code", true)}>
          Resolve newest code
        </MpButton>
        <MpButton onClick={reset}>Reset both fields</MpButton>
      </MpSpace>
      <p role="status">
        Result: {result}; Username pending: {namePending}; Code pending: {codePending}
      </p>
      <pre style={outputStyle}>{JSON.stringify(model, null, 2)}</pre>
    </section>
  );
}
