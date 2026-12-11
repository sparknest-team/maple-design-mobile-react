import { useState } from "react";
import { zhCN } from "@maple-design/ui-react/locale";

const ports = [
  { value: "north", label: "北港" },
  { value: "south", label: "南港" },
];

export default function RequiredPopupClear() {
  const [port, setPort] = useState<string | undefined>("north");
  const [protectPort, setProtectPort] = useState(false);

  return (
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      <MpForm model={{ port }} layout="vertical">
        <MpFormItem field="port" label="港口" required>
          <MpSelect
            editMode="popup"
            value={port}
            options={ports}
            clearable
            emptyValue={() => undefined}
            onValueChange={value => setPort(typeof value === "string" ? value : undefined)}
            beforeCommit={({ value }) => value !== undefined || !protectPort}
          />
        </MpFormItem>
        <MpCheckbox checked={protectPort} onValueChange={value => setProtectPort(value === true)}>
          清空时保留已保存的港口
        </MpCheckbox>
        <p>已保存港口 <output>{ports.find(option => option.value === port)?.label ?? "未选择港口"}</output></p>
      </MpForm>
    </MpLocaleProvider>
  );
}
