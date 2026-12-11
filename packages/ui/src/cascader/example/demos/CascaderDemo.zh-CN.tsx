import { useState } from "react";
import type { CascaderModel } from "@maple-design/ui-react/cascader";

const regions = [
  { label: "东区", value: "east", children: [{ label: "港口", value: "port" }] },
  { label: "西区", value: "west", children: [{ label: "机场", value: "airport" }] },
];

export default function DeliveryRegion() {
  const [value, setValue] = useState<CascaderModel | null>();
  return <section>
    <MpCascader aria-label="配送区域" placeholder="选择配送区域" options={regions}
      pathMode value={value} onChange={setValue} />
    <MpCascader editMode="direct" filterable pathMode options={regions} searchOptionOnlyLabel
      renderOption={node => <strong>{node.label}</strong>}
      aria-label="搜索配送站点" placeholder="搜索配送站点" />
    <MpCascader editMode="direct" multiple pathMode options={regions} clearable
      renderLabel={item => <strong>{item.label}</strong>}
      renderClearIcon={({ buttonProps }) => <button {...buttonProps} aria-label="清空站点">×</button>}
      aria-label="配送停靠站" defaultValue={[["east", "port"], ["west", "airport"]]} />
  </section>;
}
