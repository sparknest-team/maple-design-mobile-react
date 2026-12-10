import { useState } from "react";

function searchPorts(query: string) {
  return ["上海", "shanghai"].some(name => name === query.toLowerCase())
    ? [{value: "shanghai", label: "Shanghai Port"}]
    : [];
}

export default function SearchComposition() {
  const [sent, setSent] = useState("");
  return <div>
    <p>Use a Chinese input method to enter 上海. Search starts after you confirm the composition.</p>
    <MpCascader editMode="direct" filterable aria-label="Search ports by name" placeholder="Search ports by name"
      options={searchPorts} onSearch={setSent} searchDelay={120} />
    <p role="status">{sent || "No search yet"}</p>
  </div>;
}
