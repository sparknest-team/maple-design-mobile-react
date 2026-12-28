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
  const [result, setResult] = useState("尚未提交");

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
          const next = errors ? "未通过" : "通过";
          setResult(next);
          Message(`提交结果：${next}`);
        }}
        onReset={() => {
          setResult("已重置");
          Message("表单已重置");
        }}
      >
        <MpSpace direction="column" align="stretch" size={[14, 0]}>
          <MpFormItem field="username" rules={[(value) => Boolean(value) || "用户名不能为空"]}>
            <MpInput
              value={formData.username}
              editMode="direct"
              placeholder="请输入用户名"
              onValueChange={(v) => setFormData((prev) => ({ ...prev, username: v ?? "" }))}
            />
          </MpFormItem>
          <MpFormItem field="password" rules={[(value) => Boolean(value) || "密码不能为空"]}>
            <MpInput
              value={formData.password}
              editMode="direct"
              type="password"
              placeholder="请输入密码"
              onValueChange={(v) => setFormData((prev) => ({ ...prev, password: v ?? "" }))}
            />
          </MpFormItem>
          <MpSpace>
            <MpButton status="primary" htmlType="submit">
              提交
            </MpButton>
            <MpButton htmlType="reset">重置</MpButton>
          </MpSpace>
        </MpSpace>
      </MpForm>
      <p role="status">提交结果：{result}</p>
      <pre style={outputStyle}>{JSON.stringify(formData, null, 2)}</pre>
    </>
  );
}
