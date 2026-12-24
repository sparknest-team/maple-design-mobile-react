import { useState } from "react";
import type { FieldDecoratorLoadingMode } from "@maple-design/ui-react/field-decorator";

export default function FieldDecoratorLoading() {
  const [busy, setBusy] = useState(true);
  const [mode, setMode] = useState<FieldDecoratorLoadingMode>("line");
  const [text, setText] = useState("加载时仍可编辑");
  return (
    <MpSpace direction="column" size={16}>
      <MpSpace>
        <MpSwitch value={busy} onValueChange={(next) => setBusy(next === true)} />
        加载状态
      </MpSpace>
      <MpRadioGroup
        value={mode}
        onValueChange={(next) => setMode(next === "default" ? "default" : "line")}
        options={["default", "line"]}
        variant="enclosed"
        aria-label="字段加载布局"
      />
      <MpForm layout="vertical">
        <MpFormItem label="文本">
          <MpInput
            value={text}
            onValueChange={(next) => setText(next ?? "")}
            loading={busy}
            loadingMode={mode}
          />
        </MpFormItem>
        <MpFormItem label="多行文本">
          <MpTextarea
            value={text}
            onValueChange={(next) => setText(next ?? "")}
            loading={busy}
            loadingMode={mode}
          />
        </MpFormItem>
        <MpFormItem label="选择">
          <MpSelect
            editMode="direct"
            options={[{ label: "选项", value: "a" }]}
            loading={busy}
            loadingMode={mode}
          />
        </MpFormItem>
        <MpFormItem label="日期">
          <MpDate editMode="direct" loading={busy} loadingMode={mode} />
        </MpFormItem>
      </MpForm>
      <p>
        加载展示由同一个 FieldDecorator 实现，不隐式禁用输入；需要禁止操作时单独设置 disabled 或 readOnly。
      </p>
    </MpSpace>
  );
}
