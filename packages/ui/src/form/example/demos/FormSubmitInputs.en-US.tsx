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
    task.resolve(task.value === "allowed" ? true : "Enter allowed");
  }

  return (
    <section>
      <p>Edit while waiting, then resolve the old result: submissions stay at 0. Submit again and resolve the new check to notify.</p>
      <MpForm
        model={model}
        editMode="direct"
        onSubmit={(data) => {
          setSubmissions((prev) => prev + 1);
          setSnapshot(JSON.stringify({ values: data.values, valid: !data.errors }));
        }}
      >
        <MpFormItem field="name" label="Name" htmlFor={id} rules={rules} validateTrigger={[]} feedback>
          <MpInput
            id={id}
            value={model.name}
            editMode="direct"
            onValueChange={(v) => setModel({ name: v ?? "" })}
          />
        </MpFormItem>
        <MpSpace wrap>
          <MpButton htmlType="submit">Submit</MpButton>
          <MpButton htmlType="button" disabled={!pendingCount} onClick={complete}>
            Resolve oldest
          </MpButton>
        </MpSpace>
      </MpForm>
      <p role="status">
        Submissions: {submissions}; pending: {pendingCount}
      </p>
      <pre style={outputStyle}>{snapshot}</pre>
    </section>
  );
}
