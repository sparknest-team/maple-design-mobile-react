import { Activity, useCallback, useState } from "react";

export default function ResumeDirectorySearch() {
  const [hidden, setHidden] = useState(false);
  const [queries, setQueries] = useState<string[]>([]);
  const [selected, setSelected] = useState("");
  const load = useCallback((query: string) => {
    if (!query) return [];
    setQueries(items => [...items, query]);
    return query.toLowerCase().includes("port")
      ? [{ value: "port", label: "Harbor depot" }]
      : [];
  }, []);

  return (
    <section>
      <button type="button" onClick={() => setHidden(flag => !flag)}>
        {hidden ? "Restore directory" : "Hide directory"}
      </button>
      <Activity mode={hidden ? "hidden" : "visible"}>
        <MpAutoComplete editMode="direct" aria-label="Depot lookup" options={load} searchDelay={5000}
          onSelect={value => setSelected(value)} />
      </Activity>
      <p>Executed queries <output>{queries.length ? queries.join(", ") : "None"}</output></p>
      <p>Selected depot <output>{selected || "None"}</output></p>
    </section>
  );
}
