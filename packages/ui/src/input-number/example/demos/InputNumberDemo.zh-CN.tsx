import { useState } from "react";

export default function InputNumberDemo() {
  const [value, setValue] = useState<number | null | undefined>(12);
  const [disabled, setDisabled] = useState(false);
  const [readonly, setReadonly] = useState(false);
  const [clearable, setClearable] = useState(true);
  const [hint, setHint] = useState(false);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
        <MpCheckbox
          checked={disabled}
          onValueChange={(next) => setDisabled(next === true)}
          editMode="direct"
        >
          禁用
        </MpCheckbox>
        <MpCheckbox
          checked={readonly}
          onValueChange={(next) => setReadonly(next === true)}
          editMode="direct"
        >
          只读
        </MpCheckbox>
        <MpCheckbox
          checked={clearable}
          onValueChange={(next) => setClearable(next === true)}
          editMode="direct"
        >
          可清空
        </MpCheckbox>
        <MpCheckbox
          checked={hint}
          onValueChange={(next) => setHint(next === true)}
          editMode="direct"
        >
          浮动提示
        </MpCheckbox>
      </div>
      <MpInputNumber
        value={value}
        onValueChange={setValue}
        disabled={disabled}
        readOnly={readonly}
        clearable={clearable}
        hint={hint}
        placeholder="数量"
      />
      <output>业务数值：{value ?? "空值"}</output>
    </div>
  );
}
