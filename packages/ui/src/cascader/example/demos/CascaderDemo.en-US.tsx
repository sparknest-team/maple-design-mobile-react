import { useState } from "react";
import type { CascaderModel } from "@maple-design/ui-react/cascader";

const regions = [
  { label: "East", value: "east", children: [{ label: "Port", value: "port" }] },
  { label: "West", value: "west", children: [{ label: "Airport", value: "airport" }] },
];

export default function DeliveryRegion() {
  const [value, setValue] = useState<CascaderModel | null>();
  return <section>
    <MpCascader aria-label="Delivery region" placeholder="Choose a delivery region" options={regions}
      pathMode value={value} onChange={setValue} />
    <MpCascader editMode="direct" filterable pathMode options={regions} searchOptionOnlyLabel
      renderOption={node => <strong>{node.label}</strong>}
      aria-label="Search delivery sites" placeholder="Search delivery sites" />
    <MpCascader editMode="direct" multiple pathMode options={regions} clearable
      renderLabel={item => <strong>{item.label}</strong>}
      renderClearIcon={({ buttonProps }) => <button {...buttonProps} aria-label="Clear stops">×</button>}
      aria-label="Delivery stops" defaultValue={[["east", "port"], ["west", "airport"]]} />
  </section>;
}
