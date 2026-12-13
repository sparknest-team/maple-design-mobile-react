import { useState } from "react";
import type { CascaderEditMode, CascaderModel, CascaderOption } from "@maple-design/ui-react/cascader";

const fieldNames = { label: "name", value: "id", children: "nodes" };
const devices = [{
  id: "factory", name: "Factory", nodes: [
    { id: "device-1", name: "Device one" },
    { id: "device-2", name: "Device two" },
    { id: "device-3", name: "Unavailable device", disabled: true },
  ],
}];

export default function AsyncDevices() {
  const [mode, setMode] = useState<CascaderEditMode>("popup");
  const [value, setValue] = useState<CascaderModel | null | undefined>(["factory", "device-2"]);
  const [options, setOptions] = useState<CascaderOption[]>([]);
  const [loading, setLoading] = useState(false);
  async function load() {
    setLoading(true);
    try {
      setOptions(await Promise.resolve(devices));
    } finally {
      setLoading(false);
    }
  }
  return (
    <MpSpace direction="column" align="stretch" size={16}>
      <MpFormItem layout="vertical" size="sm" label="Presentation">
        <MpRadioGroup aria-label="Presentation" style={{ width: 200 }} size="sm" variant="enclosed"
          value={mode} onValueChange={next => setMode(next === "direct" ? "direct" : "popup")}
          options={[{ label: "Direct", value: "direct" }, { label: "Popup", value: "popup" }]} />
      </MpFormItem>
      <MpButton onClick={load}>Load device tree</MpButton>
      <MpCascader editMode={mode} pathMode filterable clearable fieldNames={fieldNames}
        value={value} onValueChange={setValue} options={options} loading={loading} placeholder="Choose a device path" />
      <p>Committed path: {typeof value === "string" ? value : JSON.stringify(value, null, 2)}. Labels resolve automatically after the tree loads.</p>
    </MpSpace>
  );
}
