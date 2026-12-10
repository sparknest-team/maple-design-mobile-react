import { useState } from "react";
import type { SelectProps } from "@maple-design/ui-react/select";
const options = [
  { value: "beijing", label: "北京" },
  { value: "shanghai", label: "上海" },
  { value: "guangzhou", label: "广州" },
];
export default function LoadingIndicator() {
  const [busy, setBusy] = useState(true);
  const [value, setValue] = useState<SelectProps["value"]>("beijing");
  const [selected, setSelected] = useState<SelectProps["value"]>(["beijing"]);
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
          <MpSelect
            value={value}
            onValueChange={setValue}
            loading={busy}
            options={options}
            editMode="direct"
            loadingMode="default"
          />
        </MpFormItem>
        <MpFormItem label="底部加载线 / Line">
          <MpSelect
            value={value}
            onValueChange={setValue}
            loading={busy}
            options={options}
            editMode="direct"
            loadingMode="line"
          />
        </MpFormItem>
        <MpFormItem label="多选动作 / Multiple actions">
          <MpSelect
            value={selected}
            onValueChange={setSelected}
            loading={busy}
            options={options}
            multiple
            clearable
            filterable
            editMode="direct"
          />
        </MpFormItem>
      </MpForm>
      <p>
        {" "}
        加载时保留选择，暂停选择、清空和移除；搜索仍可输入，关闭加载后恢复。Loading
        pauses selection, clearing and removal while search remains
        editable.{" "}
      </p>
    </MpSpace>
  );
}
