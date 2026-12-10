import { useState } from "react";
import { zhCN } from "@maple-design/ui-react/locale";

const depots = [{ value: "north", label: "北区站点" }, { value: "south", label: "南区站点" }];

export default function SelectMenuRegions() {
  const [showOnEmpty, setShowOnEmpty] = useState(true);
  const [query, setQuery] = useState("");
  return (
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      <div style={{ display: "grid", gap: 8, maxWidth: 380 }}>
        <label>
          <input type="checkbox" checked={showOnEmpty} onChange={event => setShowOnEmpty(event.currentTarget.checked)} /> {"无匹配项时保留下拉菜单头尾"}
        </label>
        <MpSelect editMode="direct" aria-label="带菜单头尾的配送站搜索" placeholder="搜索配送站点" filterable={{ retainInputValue: true }}
          options={depots} inputValue={query} onInputValueChange={setQuery}
          header={<p style={{ margin: 0, padding: "6px 10px" }}>{"已安排的配送站点"}</p>}
          footer={<p style={{ margin: 0, padding: "6px 10px" }}>{"可通过站点名称搜索。"}</p>}
          renderEmpty={() => <span>{"没有匹配的站点"}</span>}
          showHeaderOnEmpty={showOnEmpty} showFooterOnEmpty={showOnEmpty} />
      </div>
    </MpLocaleProvider>
  );
}
