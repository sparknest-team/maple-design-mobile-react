import { useState } from "react";

const depots = [
  { value: "harbor", label: "港口" },
  { value: "reserved", label: "保留站点", disabled: true },
];

export default function ClearDraftSearch() {
  const [saved, setSaved] = useState(["harbor", "reserved"]);
  const [query, setQuery] = useState("");
  return (
    <section>
      <MpSelect editMode="popup" multiple needConfirm clearable emptyValue={null}
        aria-label="取件站点" filterable={{ retainInputValue: true }} options={depots}
        inputValue={query} onInputValueChange={setQuery} value={saved} onValueChange={next => setSaved(Array.isArray(next) ? next.filter(item => typeof item === "string") : [])} />
      <p>搜索词 <output aria-label="搜索词">{query || "—"}</output></p>
      <p>已保存站点 <output aria-label="已保存站点">{JSON.stringify(saved)}</output></p>
    </section>
  );
}
