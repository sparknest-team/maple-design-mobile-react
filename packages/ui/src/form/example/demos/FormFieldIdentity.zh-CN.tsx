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
  const [model, setModel] = useState({ a: "A 初始值", b: "B 初始值" });
  const [field, setField] = useState<"a" | "b" | "">("a");
  const [submissions, setSubmissions] = useState(0);
  const [result, setResult] = useState("-");

  return (
    <section>
      <p>同一个 FormItem 切换 A / B：编辑后重置，各自回到第一次绑定时的初值。</p>
      <MpRadio.Group
        variant="enclosed"
        size="sm"
        aria-label="绑定字段"
        style={{ marginBottom: 12 }}
        value={field}
        options={[
          { label: "绑定 A", value: "a" },
          { label: "绑定 B", value: "b" },
          { label: "取消绑定", value: "" },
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
          setResult(errors ? "未通过" : "通过");
        }}
      >
        <MpFormItem
          field={field}
          label={field ? `字段 ${field.toUpperCase()}` : "未绑定"}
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
            <span>尚未绑定字段</span>
          )}
        </MpFormItem>
        <MpSpace wrap>
          <MpButton htmlType="button" disabled={!field} onClick={() => field && formRef.current?.resetFields(field)}>
            重置当前字段
          </MpButton>
          <MpButton htmlType="submit" disabled={!field}>
            校验并提交
          </MpButton>
        </MpSpace>
      </MpForm>
      <p role="status">
        当前字段：{field || "-"}；提交次数：{submissions}；结果：{result}
      </p>
      <pre style={outputStyle}>{JSON.stringify(model)}</pre>
    </section>
  );
}
