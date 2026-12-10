import { useState } from "react";
import type { NavMenuKey } from "@maple-design/ui-react/nav-menu";

const categories = [
  { key: "all", label: "全部分类" },
  { key: "design", label: "设计资源" },
  { key: "development", label: "开发工具" },
];

const regions = [
  { key: "all", label: "全部地区" },
  { key: "east", label: "华东" },
  { key: "south", label: "华南" },
  { key: "north", label: "华北" },
];

export default function NavMenuDemo() {
  const [category, setCategory] = useState<NavMenuKey | null>(null);
  const [region, setRegion] = useState<NavMenuKey | null>(null);
  const [keyword, setKeyword] = useState("");
  const [appliedKeyword, setAppliedKeyword] = useState("");

  const categoryLabel = categories.find(item => item.key === category)?.label ?? "未选择";
  const regionLabel = regions.find(item => item.key === region)?.label ?? "未选择";

  return (
    <div>
      <MpNavMenu mode="horizontal" aria-label="资源筛选">
        <MpNavMenuItem value={category} onValueChange={setCategory} label="分类" options={categories} />
        <MpNavMenuItem
          value={region}
          onValueChange={setRegion}
          label="地区"
          options={regions}
          optionsMode="horizontal"
          popupLayout="full-width"
        />
        <MpNavMenuItem
          label="更多筛选"
          highlight={!!appliedKeyword}
          popupLayout="full"
          hideOnSelect={false}
          renderContent={({ close }) => (
            <div style={{ height: "100%", display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ flex: 1, minHeight: 0, overflowY: "auto" }}>
                <MpSpace direction="column" style={{ width: "100%" }}>
                  <strong>按关键词筛选</strong>
                  <MpInput
                    value={keyword}
                    onValueChange={v => setKeyword(v ?? "")}
                    placeholder="输入资源名称"
                    aria-label="资源名称"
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
                  重置
                </MpButton>
                <MpButton
                  onClick={() => {
                    setAppliedKeyword(keyword.trim());
                    close();
                  }}
                >
                  应用
                </MpButton>
              </MpSpace>
            </div>
          )}
        />
      </MpNavMenu>
      <p aria-live="polite">
        分类：{categoryLabel}；地区：{regionLabel}；关键词：{appliedKeyword || "不限"}
      </p>
    </div>
  );
}
