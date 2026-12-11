import { useState } from "react";
import type { InputTagValue } from "@maple-design/ui-react/input-tag";
import { zhCN } from "@maple-design/ui-react/locale";

export default function InputTagSearchCreate() {
  const [value, setValue] = useState<InputTagValue>([]);
  return (
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      <MpSpace direction="column" style={{ width: "100%" }} size={12}>
        <MpInputTag
          aria-label="配送线路"
          placeholder="搜索线路或创建标签"
          value={value}
          onValueChange={setValue}
          minSearchLength={2}
          uniqueValue
          options={[
            {
              isGroup: true,
              label: "配送线路",
              options: [
                { value: "north", label: "北区线路", disabled: true },
                { value: "south", label: "南区线路" },
                { value: "west", label: "西区线路" },
              ],
            },
          ]}
        />
        <output aria-live="polite">{JSON.stringify(value)}</output>
      </MpSpace>
    </MpLocaleProvider>
  );
}
