import { useState } from "react";
import { zhCN } from "@maple-design/ui-react/locale";

const options = ["包材", "安全物资", "工具"];

export default function SelectCreateOption() {
  const [value, setValue] = useState<string[]>([]);
  return (
    <MpLocaleProvider locale="zh-CN" messages={{"zh-CN": zhCN}}>
      <div style={{ maxWidth: 400 }}>
        <MpSelect aria-label="物资集合" editMode="direct" placeholder="搜索或创建集合"
          multiple creatable filterable value={value} options={options} onValueChange={next => setValue(Array.isArray(next) ? next.filter(item => typeof item === "string") : [])} />
        <p>已保存集合 <output>{JSON.stringify(value)}</output></p>
      </div>
    </MpLocaleProvider>
  );
}
