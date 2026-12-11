import { type CSSProperties } from "react";
import type { AutoCompleteEntry } from "@maple-design/ui-react/auto-complete";
const options: AutoCompleteEntry[] = [
  {
    isGroup: true,
    label: "华北",
    options: [
      { value: "beijing", label: "北京" },
      { value: "tianjin", label: "天津" },
    ],
  },
  {
    isGroup: true,
    label: "华东",
    options: [
      { value: "shanghai", label: "上海" },
      { value: "hangzhou", label: "杭州" },
    ],
  },
];

export default function GroupedSuggestionsFooter() {
  return (
    <MpSpace direction="column" size="md">
      <MpAutoComplete
        options={options}
        shouldOpen={() => true}
        placeholder="分组候选"
        style={{ width: "280px" }}
        aria-label="分组候选"
      />
      <MpAutoComplete
        options={options}
        shouldOpen={() => true}
        placeholder="自定义缩进的分组候选"
        style={{ width: "280px" }}
        triggerProps={{
          popupStyle: {
            "--mp-auto-complete-option-padding-horizontal": "20px",
          } as CSSProperties,
        }}
        aria-label="自定义缩进的分组候选"
      />
    </MpSpace>
  );
}
