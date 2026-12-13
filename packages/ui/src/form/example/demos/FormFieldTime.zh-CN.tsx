import { useState } from "react";
import { zhCN } from "@maple-design/ui-react/locale";
import type { TimeModelValue } from "@maple-design/ui-react/time";
import type { TimeRangeModelValue } from "@maple-design/ui-react/time-range";

type EditMode = "direct" | "popup";
const presentations = [
  { value: "direct", label: "直接编辑" },
  { value: "popup", label: "弹层编辑" },
];

type Model = {
  time: TimeModelValue;
  times: TimeRangeModelValue;
};

export default function FormFieldTime() {
  const [editMode, setEditMode] = useState<EditMode>("popup");
  const [model, setModel] = useState<Model>({ time: "09:30", times: ["09:30", "18:00"] });

  return (
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      <section aria-label="时间字段">
        <MpForm.Item layout="vertical" label="字段展示方式">
          <MpRadioGroup aria-label="字段展示方式" options={presentations}
            variant="enclosed" size="sm" value={editMode} editMode="direct"
            onValueChange={mode => {
              if (mode === "direct" || mode === "popup") setEditMode(mode);
            }}/>
        </MpForm.Item>
        <MpForm model={model} editMode={editMode}>
          <MpForm.Item field="time" label="时间">
            <MpTime value={model.time} format="HH:mm" inputEditable
              onValueChange={time => setModel(previous => ({ ...previous, time }))}/>
          </MpForm.Item>
          <MpForm.Item field="times" label="时间范围">
            <MpTimeRange value={model.times} format="HH:mm" inputEditable
              onValueChange={times => setModel(previous => ({ ...previous, times }))}/>
          </MpForm.Item>
        </MpForm>
        <pre>{JSON.stringify(model, null, 2)}</pre>
      </section>
    </MpLocaleProvider>
  );
}
