import { useState } from "react";
import type { CascaderEditMode, CascaderModel, CascaderOption } from "@maple-design/ui-react/cascader";

const fieldNames = { label: "name", value: "id", children: "nodes" };
const devices = [{
  id: "factory", name: "工厂", nodes: [
    { id: "device-1", name: "设备一" },
    { id: "device-2", name: "设备二" },
    { id: "device-3", name: "检修设备", disabled: true },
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
      <MpFormItem layout="vertical" size="sm" label="展示方式">
        <MpRadioGroup aria-label="展示方式" style={{ width: 200 }} size="sm" variant="enclosed"
          value={mode} onValueChange={next => setMode(next === "direct" ? "direct" : "popup")}
          options={[{ label: "直接编辑", value: "direct" }, { label: "弹窗编辑", value: "popup" }]} />
      </MpFormItem>
      <MpButton onClick={load}>加载设备树</MpButton>
      <MpCascader editMode={mode} pathMode filterable clearable fieldNames={fieldNames}
        value={value} onValueChange={setValue} options={options} loading={loading} placeholder="选择设备路径" />
      <p>已提交路径：{typeof value === "string" ? value : JSON.stringify(value, null, 2)}。标签与 ID 分离，异步加载后自动回显。</p>
    </MpSpace>
  );
}
