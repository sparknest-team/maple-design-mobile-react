import { useEffect, useId, useMemo, useRef, useState, type CSSProperties } from "react";
import type { FormRule } from "@maple-design/ui-react/form";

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

export default function FormSubmitInputs() {
  const id = useId();
  const [model, setModel] = useState({ name: "allowed" });
  const pendingRef = useRef<{ value: unknown; resolve: (result: boolean | string) => void }[]>([]);
  const [pendingCount, setPendingCount] = useState(0);
  const [submissions, setSubmissions] = useState(0);
  const [snapshot, setSnapshot] = useState("-");

  const rules = useMemo<FormRule[]>(
    () => [
      (value) =>
        new Promise<boolean | string>((resolve) => {
          pendingRef.current.push({ value, resolve });
          setPendingCount(pendingRef.current.length);
        }),
    ],
    [],
  );

  useEffect(
    () => () => {
      pendingRef.current.splice(0).forEach((task) => task.resolve(false));
    },
    [],
  );

  function complete() {
    const task = pendingRef.current.shift();
    if (!task) return;
    setPendingCount(pendingRef.current.length);
    task.resolve(task.value === "allowed" ? true : "请输入 allowed");
  }

  return (
    <section>
      <p>提交后修改输入，再返回旧结果：提交次数仍为 0。重新提交并返回本次结果，才会触发提交通知。</p>
      <MpForm
        model={model}
        editMode="direct"
        onSubmit={(data) => {
          setSubmissions((prev) => prev + 1);
          setSnapshot(JSON.stringify({ values: data.values, valid: !data.errors }));
        }}
      >
        <MpFormItem field="name" label="名称" htmlFor={id} rules={rules} validateTrigger={[]} feedback>
          <MpInput
            id={id}
            value={model.name}
            editMode="direct"
            onValueChange={(v) => setModel({ name: v ?? "" })}
          />
        </MpFormItem>
        <MpSpace wrap>
          <MpButton htmlType="submit">提交</MpButton>
          <MpButton htmlType="button" disabled={!pendingCount} onClick={complete}>
            返回最早结果
          </MpButton>
        </MpSpace>
      </MpForm>
      <p role="status">
        提交次数：{submissions}；等待：{pendingCount}
      </p>
      <pre style={outputStyle}>{snapshot}</pre>
    </section>
  );
}
