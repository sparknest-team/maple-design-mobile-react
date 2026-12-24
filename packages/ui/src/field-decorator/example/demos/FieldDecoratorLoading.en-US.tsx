import { useState } from "react";
import type { FieldDecoratorLoadingMode } from "@maple-design/ui-react/field-decorator";

export default function FieldDecoratorLoading() {
  const [busy, setBusy] = useState(true);
  const [mode, setMode] = useState<FieldDecoratorLoadingMode>("line");
  const [text, setText] = useState("Editable while loading");
  return (
    <MpSpace direction="column" size={16}>
      <MpSpace>
        <MpSwitch value={busy} onValueChange={(next) => setBusy(next === true)} />
        Loading
      </MpSpace>
      <MpRadioGroup
        value={mode}
        onValueChange={(next) => setMode(next === "default" ? "default" : "line")}
        options={["default", "line"]}
        variant="enclosed"
        aria-label="Field loading layout"
      />
      <MpForm layout="vertical">
        <MpFormItem label="Item">
          <MpInput
            value={text}
            onValueChange={(next) => setText(next ?? "")}
            loading={busy}
            loadingMode={mode}
          />
        </MpFormItem>
        <MpFormItem label="Multiline text">
          <MpTextarea
            value={text}
            onValueChange={(next) => setText(next ?? "")}
            loading={busy}
            loadingMode={mode}
          />
        </MpFormItem>
        <MpFormItem label="Select">
          <MpSelect
            editMode="direct"
            options={[{ label: "Item", value: "a" }]}
            loading={busy}
            loadingMode={mode}
          />
        </MpFormItem>
        <MpFormItem label="Date">
          <MpDate editMode="direct" loading={busy} loadingMode={mode} />
        </MpFormItem>
      </MpForm>
      <p>
        The loading state uses the same FieldDecorator and controls appearance independently. To disable interaction,
        set disabled or readOnly.
      </p>
    </MpSpace>
  );
}
