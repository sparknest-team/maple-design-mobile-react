import { useId, useRef, useState, type CSSProperties } from "react";
import type { FormInstance } from "@maple-design/ui-react/form";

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

export default function FormFieldIdentity() {
  const id = useId();
  const formRef = useRef<FormInstance>(null);
  const [model, setModel] = useState({ a: "A initial", b: "B initial" });
  const [field, setField] = useState<"a" | "b" | "">("a");
  const [submissions, setSubmissions] = useState(0);
  const [result, setResult] = useState("-");

  return (
    <section>
      <p>The same FormItem retains a separate initial value for each bound field when switching A / B.</p>
      <MpRadio.Group
        variant="enclosed"
        size="sm"
        aria-label="Bound field"
        style={{ marginBottom: 12 }}
        value={field}
        options={[
          { label: "Bind A", value: "a" },
          { label: "Bind B", value: "b" },
          { label: "Unbind", value: "" },
        ]}
        onValueChange={next => {
          if (next === "a" || next === "b" || next === "") setField(next);
        }}
      />
      <MpForm
        ref={formRef}
        model={model}
        editMode="direct"
        onModelChange={(next) =>
          setModel({
            a: String(next.a ?? ""),
            b: String(next.b ?? ""),
          })
        }
        onSubmit={({ errors }) => {
          setSubmissions((prev) => prev + 1);
          setResult(errors ? "invalid" : "valid");
        }}
      >
        <MpFormItem
          field={field}
          label={field ? `Field ${field.toUpperCase()}` : "Unbound"}
          htmlFor={field ? id : undefined}
          required
          feedback
          validateTrigger={[]}
        >
          {field ? (
            <MpInput
              id={id}
              value={model[field]}
              editMode="direct"
              onValueChange={(v) => setModel((prev) => ({ ...prev, [field]: v ?? "" }))}
            />
          ) : (
            <span>No bound field</span>
          )}
        </MpFormItem>
        <MpSpace wrap>
          <MpButton htmlType="button" disabled={!field} onClick={() => field && formRef.current?.resetFields(field)}>
            Reset current
          </MpButton>
          <MpButton htmlType="submit" disabled={!field}>
            Validate and submit
          </MpButton>
        </MpSpace>
      </MpForm>
      <p role="status">
        Field: {field || "-"}; submissions: {submissions}; result: {result}
      </p>
      <pre style={outputStyle}>{JSON.stringify(model)}</pre>
    </section>
  );
}
