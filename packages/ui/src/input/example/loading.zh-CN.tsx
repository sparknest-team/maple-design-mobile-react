import { useState } from "react";
export default function DemoLoading() {
  const [busy, setBusy] = useState(true);
  const [value, setValue] = useState("加载时仍可编辑");
  return (
    <MpSpace direction="column" size={16} style={{ width: "100%" }}>
      <MpForm layout="vertical">
        <MpFormItem label="加载状态 / Loading">
          <MpSwitch
            value={busy}
            onValueChange={(next) => setBusy(next === true)}
          />
        </MpFormItem>
        <MpFormItem label="默认指示器 / Default">
          <MpInput
            value={value}
            onValueChange={(next) => setValue(next ?? "")}
            loading={busy}
            placeholder="加载时仍可编辑 / Editable while loading"
            loadingMode="default"
          />
        </MpFormItem>
        <MpFormItem label="底部加载线 / Line">
          <MpInput
            value={value}
            onValueChange={(next) => setValue(next ?? "")}
            loading={busy}
            placeholder="加载时仍可编辑 / Editable while loading"
            loadingMode="line"
          />
        </MpFormItem>
      </MpForm>
      <p>
        切换加载状态；加载时仍可输入和清空。Loading keeps the input editable.
      </p>
    </MpSpace>
  );
}
