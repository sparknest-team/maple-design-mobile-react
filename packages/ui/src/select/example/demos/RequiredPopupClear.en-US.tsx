import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

const ports = [
  { value: "north", label: "North port" },
  { value: "south", label: "South port" },
];

export default function RequiredPopupClear() {
  const [port, setPort] = useState<string | undefined>("north");
  const [protectPort, setProtectPort] = useState(false);

  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <MpForm model={{ port }} layout="vertical">
        <MpFormItem field="port" label="Port" required>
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
          Keep the saved port when clearing
        </MpCheckbox>
        <p>Saved port <output>{ports.find(option => option.value === port)?.label ?? "No port selected"}</output></p>
      </MpForm>
    </MpLocaleProvider>
  );
}
