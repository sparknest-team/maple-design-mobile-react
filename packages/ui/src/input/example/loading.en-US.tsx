import { useState } from "react";
export default function DemoLoading() {
  const [busy, setBusy] = useState(true);
  const [value, setValue] = useState("Editable while loading");
  return (
    <MpSpace direction="column" size={16} style={{ width: "100%" }}>
      <MpForm layout="vertical">
        <MpFormItem label="Loading">
          <MpSwitch
            value={busy}
            onValueChange={(next) => setBusy(next === true)}
          />
        </MpFormItem>
        <MpFormItem label="Default">
          <MpInput
            value={value}
            onValueChange={(next) => setValue(next ?? "")}
            loading={busy}
            placeholder="Editable while loading"
            loadingMode="default"
          />
        </MpFormItem>
        <MpFormItem label="Line">
          <MpInput
            value={value}
            onValueChange={(next) => setValue(next ?? "")}
            loading={busy}
            placeholder="Editable while loading"
            loadingMode="line"
          />
        </MpFormItem>
      </MpForm>
      <p>Loading keeps the input editable.</p>
    </MpSpace>
  );
}
