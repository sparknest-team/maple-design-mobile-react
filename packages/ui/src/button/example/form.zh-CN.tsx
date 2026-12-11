import { useState } from "react";

export default function ButtonForm() {
  const [value, setValue] = useState("可编辑");
  const [submissions, setSubmissions] = useState(0);
  const [event, setEvent] = useState("使用 Tab 或 Enter");

  return (
    <>
      <MpForm
        onSubmit={() => setSubmissions((n) => n + 1)}
        onReset={() => setValue("可编辑")}
        style={{ display: "flex", flexWrap: "wrap", gap: 12 }}
      >
        <MpInput
          value={value}
          onValueChange={(next) => setValue(next ?? "")}
          aria-label="示例输入框"
          placeholder="示例输入框"
          style={{ width: "100%", maxWidth: 280 }}
        />
        <MpButton htmlType="submit">提交</MpButton>
        <MpButton htmlType="reset">重置</MpButton>
        <MpButton focusable={false}>跳过 Tab</MpButton>
        <MpButton
          onFocus={() => setEvent("focus")}
          onBlur={() => setEvent("blur")}
          onClick={() => setEvent("click")}
        >
          事件目标
        </MpButton>
      </MpForm>
      <p aria-live="polite">
        提交次数：{submissions}; {event}
      </p>
    </>
  );
}
