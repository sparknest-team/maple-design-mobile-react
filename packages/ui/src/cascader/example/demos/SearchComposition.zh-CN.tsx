import { useState } from "react";

function searchPorts(query: string) {
  return ["上海", "shanghai"].some(name => name === query.toLowerCase())
    ? [{value: "shanghai", label: "上海港"}]
    : [];
}

export default function SearchComposition() {
  const [sent, setSent] = useState("");
  return <div>
    <p>用输入法输入「上海」，组词确认后再查询。</p>
    <MpCascader editMode="direct" filterable aria-label="按名称搜索港口" placeholder="按名称搜索港口"
      options={searchPorts} onSearch={setSent} searchDelay={120} />
    <p role="status">{sent || "尚未搜索"}</p>
  </div>;
}
