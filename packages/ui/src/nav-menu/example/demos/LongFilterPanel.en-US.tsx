import { useState } from "react";
import type { NavMenuKey, NavMenuOption } from "@maple-design/ui-react/nav-menu";
import type { CheckboxValue } from "@maple-design/ui-react/checkbox";

const options: NavMenuOption[] = Array.from({ length: 40 }, (_, index) => ({
  key: index,
  label: `Item ${index + 1}`,
}));

const conditions = Array.from({ length: 40 }, (_, index) => ({
  value: index,
  label: `Condition ${index + 1}`,
}));

export default function LongFilterPanel() {
  const [value, setValue] = useState<NavMenuKey | null>(null);
  const [draft, setDraft] = useState<CheckboxValue[]>([]);
  const [applied, setApplied] = useState<CheckboxValue[]>([]);

  return (
    <div data-nav-long-demo>
      <MpNavMenu aria-label="Long filter panel">
        <MpNavMenuItem value={value} onValueChange={setValue} label="Long list" options={options} />
        <MpNavMenuItem
          label="More conditions"
          popupLayout="full"
          highlight={applied.length > 0}
          hideOnSelect={false}
          renderContent={({ close }) => (
            <div style={{ height: "100%", display: "flex", flexDirection: "column", gap: 16 }}>
              <strong>Filters</strong>
              <div data-nav-filter-body style={{ flex: 1, minHeight: 0, overflowY: "auto", overscrollBehavior: "contain" }}>
                <MpCheckboxGroup
                  value={draft}
                  onValueChange={next => setDraft(next ?? [])}
                  options={conditions}
                  orientation="vertical"
                />
              </div>
              <MpSpace>
                <MpButton
                  onClick={() => {
                    setDraft([]);
                    setApplied([]);
                    close();
                  }}
                >
                  Reset
                </MpButton>
                <MpButton
                  onClick={() => {
                    setApplied([...draft]);
                    close();
                  }}
                >
                  Apply conditions
                </MpButton>
              </MpSpace>
            </div>
          )}
        />
      </MpNavMenu>
      <p aria-live="polite">
        Selected list item: {value ?? "Not selected"}; Applied {applied.length} items
      </p>
    </div>
  );
}
