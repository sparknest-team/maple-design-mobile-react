import { useState, type CSSProperties } from "react";
import { Message } from "@maple-design/ui-react/message";
import "@maple-design/ui-react/message/style";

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

export default function FormEvents() {
  const [formData, setFormData] = useState({ username: "", password: "" });
  const [result, setResult] = useState("Not submitted");

  return (
    <>
      <MpForm
        editMode="direct"
        model={formData}
        onModelChange={(next) =>
          setFormData({
            username: String(next.username ?? ""),
            password: String(next.password ?? ""),
          })
        }
        onSubmit={({ errors }) => {
          setResult(errors ? "Invalid" : "Valid");
          Message(`Submit: ${errors ? "invalid" : "valid"}`);
        }}
        onReset={() => {
          setResult("Reset");
          Message("Form reset");
        }}
      >
        <MpSpace direction="column" align="stretch" size={[14, 0]}>
          <MpFormItem field="username" rules={[(value) => Boolean(value) || "Username is required"]}>
            <MpInput
              value={formData.username}
              editMode="direct"
              placeholder="Username"
              onValueChange={(v) => setFormData((prev) => ({ ...prev, username: v ?? "" }))}
            />
          </MpFormItem>
          <MpFormItem field="password" rules={[(value) => Boolean(value) || "Password is required"]}>
            <MpInput
              value={formData.password}
              editMode="direct"
              type="password"
              placeholder="Password"
              onValueChange={(v) => setFormData((prev) => ({ ...prev, password: v ?? "" }))}
            />
          </MpFormItem>
          <MpSpace>
            <MpButton status="primary" htmlType="submit">
              Submit
            </MpButton>
            <MpButton htmlType="reset">Reset</MpButton>
          </MpSpace>
        </MpSpace>
      </MpForm>
      <p role="status">Submit result: {result}</p>
      <pre style={outputStyle}>{JSON.stringify(formData, null, 2)}</pre>
    </>
  );
}
