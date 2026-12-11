import { useRef, useState } from "react";
import type { CascaderModel } from "@maple-design/ui-react/cascader";
import { zhCN } from "@maple-design/ui-react/locale";

const regions = [{
  value: "coast",
  label: "沿海",
  children: [
    { value: "harbor", label: "港口" },
    { value: "quay", label: "已关闭的码头", disabled: true },
  ],
}];

export default function ManageSelectedPaths() {
  const [value, setValue] = useState<CascaderModel | null | undefined>([["coast", "harbor"], ["coast", "quay"]]);
  const attempts = useRef(0);

  return <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
    <MpCascader aria-label="配送站点" options={regions} editMode="popup" multiple pathMode clearable
      value={value} onValueChange={setValue} beforeCommit={async () => {
        attempts.current += 1;
        if (attempts.current === 1) throw new Error("保存失败，请重试。");
        return true;
      }} />
    <output aria-label="已保存路径">{JSON.stringify(value)}</output>
  </MpLocaleProvider>;
}
