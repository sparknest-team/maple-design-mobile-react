import { useState } from "react";
import { zhCN } from "@maple-design/ui-react/locale";

const regions = [{ value: "north", label: "北区" }, { value: "south", label: "南区" }];
const depots = {
  north: [{ value: "N-A", label: "北区 A 站" }, { value: "N-B", label: "北区 B 站" }],
  south: [{ value: "S-A", label: "南区 A 站" }, { value: "S-B", label: "南区 B 站" }],
};

export default function SelectLinkedFields() {
  const [selection, setSelection] = useState<{ region: keyof typeof depots; depot?: string }>({ region: "north", depot: "N-A" });
  return (
    <MpLocaleProvider locale="zh-CN" messages={{"zh-CN": zhCN}}>
      <div style={{ display: "grid", gap: 10, maxWidth: 380 }}>
        <MpSelect aria-label="发货区域" editMode="direct" value={selection.region} clearable={false} options={regions}
          onValueChange={region => {
            if (region === "north" || region === "south") setSelection({ region, depot: undefined });
          }} />
        <MpSelect aria-label="发货站点" editMode="direct" placeholder="选择站点" value={selection.depot}
          options={depots[selection.region]} onValueChange={depot => setSelection(previous => ({ ...previous, depot: typeof depot === "string" ? depot : undefined }))} />
        <output>{JSON.stringify({ ...selection, depot: selection.depot ?? null })}</output>
      </div>
    </MpLocaleProvider>
  );
}
