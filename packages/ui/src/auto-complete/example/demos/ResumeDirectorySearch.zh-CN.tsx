import { Activity, useCallback, useState } from "react";

export default function ResumeDirectorySearch() {
  const [hidden, setHidden] = useState(false);
  const [queries, setQueries] = useState<string[]>([]);
  const [selected, setSelected] = useState("");
  const load = useCallback((query: string) => {
    if (!query) return [];
    setQueries(items => [...items, query]);
    return query.toLowerCase().includes("port")
      ? [{ value: "port", label: "港口仓" }]
      : [];
  }, []);

  return (
    <section>
      <button type="button" onClick={() => setHidden(flag => !flag)}>
        {hidden ? "恢复目录" : "隐藏目录"}
      </button>
      <Activity mode={hidden ? "hidden" : "visible"}>
        <MpAutoComplete editMode="direct" aria-label="仓点查询" options={load} searchDelay={5000}
          onSelect={value => setSelected(value)} />
      </Activity>
      <p>已执行查询 <output>{queries.length ? queries.join(", ") : "暂无"}</output></p>
      <p>已选仓点 <output>{selected || "暂无"}</output></p>
    </section>
  );
}
