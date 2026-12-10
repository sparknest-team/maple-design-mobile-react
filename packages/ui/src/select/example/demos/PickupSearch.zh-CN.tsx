import { useState } from "react";

async function loadLocations(query: string) {
  return /^(上海|shanghai)$/i.test(query.trim()) ? [{value: "shanghai", label: "上海提货点"}] : [];
}

function LocationField({ label, editMode }: { label: string; editMode: "direct" | "popup" }) {
  const [value, setValue] = useState<string>();
  const [queries, setQueries] = useState<string[]>([]);

  return (
    <article>
      <h3>{label}</h3>
      <MpSelect
        aria-label={label}
        placeholder={label}
        editMode={editMode}
        filterable
        options={loadLocations}
        searchDelay={150}
        onSearch={query => setQueries(current => [...current, query])}
        onValueChange={next => setValue(typeof next === "string" ? next : "")}
      />
      <p>已发送的查询 <output>{queries.join(", ") || "无"}</output></p>
      <p>已选提货点 <output>{value === "shanghai" ? "上海提货点" : "无"}</output></p>
    </article>
  );
}

export default function PickupSearch() {
  return (
    <section>
      <h2>按城市查找提货点</h2>
      <p>用拼音输入法输入“上海”，再用方向键和 Enter 选择提货点。</p>
      <LocationField label="直接选择提货点" editMode="direct" />
      <LocationField label="在弹层选择提货点" editMode="popup" />
    </section>
  );
}
