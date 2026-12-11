import { useEffect, useState } from "react";
import type { SelectOption } from "@maple-design/ui-react/select";
import { enUS } from "@maple-design/ui-react/locale";

const inventory: SelectOption[] = [{ value: "north", label: "North relay" }, { value: "south", label: "South relay" }];

export default function SelectSharedDevices() {
  const [options, setOptions] = useState<SelectOption[]>([]);
  const [revision, setRevision] = useState(0);
  const [loadedRevision, setLoadedRevision] = useState(-1);
  const loading = loadedRevision !== revision;

  useEffect(() => {
    const timer = setTimeout(() => {
      setOptions(inventory);
      setLoadedRevision(revision);
    }, 400);
    return () => clearTimeout(timer);
  }, [revision]);

  return <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
    <div style={{ display: "grid", gap: 8, maxWidth: 400 }}>
      <button type="button" onClick={() => setRevision(current => current + 1)}>{"Reload both fields"}</button>
      <MpSelect editMode="direct" aria-label="Primary relay" filterable defaultValue="north" options={options} loading={loading} />
      <MpSelect editMode="direct" aria-label="Secondary relay" filterable defaultValue="south" options={options} loading={loading} />
      <output>{loading ? "Loading the shared catalog" : "Catalog revision" + " " + (loadedRevision + 1)}</output>
    </div>
  </MpLocaleProvider>;
}
