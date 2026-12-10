import { useState } from "react";
import type { NavMenuKey } from "@maple-design/ui-react/nav-menu";

const categories = [
  { key: "all", label: "All categories" },
  { key: "design", label: "Design resources" },
  { key: "development", label: "Developer tools" },
];

const regions = [
  { key: "all", label: "All regions" },
  { key: "east", label: "East China" },
  { key: "south", label: "South China" },
  { key: "north", label: "North China" },
];

export default function NavMenuDemo() {
  const [category, setCategory] = useState<NavMenuKey | null>(null);
  const [region, setRegion] = useState<NavMenuKey | null>(null);
  const [keyword, setKeyword] = useState("");
  const [appliedKeyword, setAppliedKeyword] = useState("");

  const categoryLabel = categories.find(item => item.key === category)?.label ?? "Not selected";
  const regionLabel = regions.find(item => item.key === region)?.label ?? "Not selected";

  return (
    <div>
      <MpNavMenu mode="horizontal" aria-label="Resource filters">
        <MpNavMenuItem value={category} onValueChange={setCategory} label="Category" options={categories} />
        <MpNavMenuItem
          value={region}
          onValueChange={setRegion}
          label="Region"
          options={regions}
          optionsMode="horizontal"
          popupLayout="full-width"
        />
        <MpNavMenuItem
          label="More filters"
          highlight={!!appliedKeyword}
          popupLayout="full"
          hideOnSelect={false}
          renderContent={({ close }) => (
            <div style={{ height: "100%", display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ flex: 1, minHeight: 0, overflowY: "auto" }}>
                <MpSpace direction="column" style={{ width: "100%" }}>
                  <strong>Filter by keyword</strong>
                  <MpInput
                    value={keyword}
                    onValueChange={v => setKeyword(v ?? "")}
                    placeholder="Enter resource name"
                    aria-label="Resource name"
                  />
                </MpSpace>
              </div>
              <MpSpace>
                <MpButton
                  onClick={() => {
                    setKeyword("");
                    setAppliedKeyword("");
                    close();
                  }}
                >
                  Reset
                </MpButton>
                <MpButton
                  onClick={() => {
                    setAppliedKeyword(keyword.trim());
                    close();
                  }}
                >
                  Apply
                </MpButton>
              </MpSpace>
            </div>
          )}
        />
      </MpNavMenu>
      <p aria-live="polite">
        Category: {categoryLabel}; Region: {regionLabel}; Keyword: {appliedKeyword || "Any"}
      </p>
    </div>
  );
}
