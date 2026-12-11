import { useState } from "react";
import type { NavMenuKey, NavMenuOption } from "@maple-design/ui-react/nav-menu";
import type { CheckboxValue } from "@maple-design/ui-react/checkbox";

const options: NavMenuOption[] = Array.from({ length: 40 }, (_, index) => ({
  key: index,
  label: `选项 ${index + 1}`,
}));

const conditions = Array.from({ length: 40 }, (_, index) => ({
  value: index,
  label: `条件 ${index + 1}`,
}));

export default function LongFilterPanel() {
  const [value, setValue] = useState<NavMenuKey | null>(null);
  const [draft, setDraft] = useState<CheckboxValue[]>([]);
  const [applied, setApplied] = useState<CheckboxValue[]>([]);

  return (
    <div data-nav-long-demo>
      <MpNavMenu aria-label="长内容筛选">
        <MpNavMenuItem value={value} onValueChange={setValue} label="长列表" options={options} />
        <MpNavMenuItem
          label="更多条件"
          popupLayout="full"
          highlight={applied.length > 0}
          hideOnSelect={false}
          renderContent={({ close }) => (
            <div style={{ height: "100%", display: "flex", flexDirection: "column", gap: 16 }}>
              <strong>筛选条件</strong>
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
                  重置
                </MpButton>
                <MpButton
                  onClick={() => {
                    setApplied([...draft]);
                    close();
                  }}
                >
                  应用条件
                </MpButton>
              </MpSpace>
            </div>
          )}
        />
      </MpNavMenu>
      <p aria-live="polite">
        长列表选中：{value ?? "未选择"}；已应用 {applied.length} 项
      </p>
    </div>
  );
}
