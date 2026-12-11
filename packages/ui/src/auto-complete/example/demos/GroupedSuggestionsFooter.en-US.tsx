import { type CSSProperties } from "react";
import type { AutoCompleteEntry } from "@maple-design/ui-react/auto-complete";
const options: AutoCompleteEntry[] = [
  {
    isGroup: true,
    label: "Northern China",
    options: [
      { value: "beijing", label: "Beijing" },
      { value: "tianjin", label: "Tianjin" },
    ],
  },
  {
    isGroup: true,
    label: "Eastern China",
    options: [
      { value: "shanghai", label: "Shanghai" },
      { value: "hangzhou", label: "Hangzhou" },
    ],
  },
];

export default function GroupedSuggestionsFooter() {
  return (
    <MpSpace direction="column" size="md">
      <MpAutoComplete
        options={options}
        shouldOpen={() => true}
        placeholder="Grouped suggestions"
        style={{ width: "280px" }}
        aria-label="Grouped suggestions"
      />
      <MpAutoComplete
        options={options}
        shouldOpen={() => true}
        placeholder="Grouped suggestions with custom inset"
        style={{ width: "280px" }}
        triggerProps={{
          popupStyle: {
            "--mp-auto-complete-option-padding-horizontal": "20px",
          } as CSSProperties,
        }}
        aria-label="Grouped suggestions with custom inset"
      />
    </MpSpace>
  );
}
