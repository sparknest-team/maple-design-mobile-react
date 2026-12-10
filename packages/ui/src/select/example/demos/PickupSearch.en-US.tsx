import { useState } from "react";

async function loadLocations(query: string) {
  return /^(上海|shanghai)$/i.test(query.trim()) ? [{value: "shanghai", label: "Shanghai pickup location"}] : [];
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
      <p>Sent queries <output>{queries.join(", ") || "None"}</output></p>
      <p>Selected pickup location <output>{value === "shanghai" ? "Shanghai pickup location" : "None"}</output></p>
    </article>
  );
}

export default function PickupSearch() {
  return (
    <section>
      <h2>Find a pickup location by city</h2>
      <p>Use a Pinyin input method to enter 上海, then choose the location with the arrow keys and Enter.</p>
      <LocationField label="Choose in the field" editMode="direct" />
      <LocationField label="Choose in the dialog" editMode="popup" />
    </section>
  );
}
