import { useState } from "react";

export default function SelectedSummary() {
  const [stops, setStops] = useState<string[]>(["Harbor", "Pier"]);
  return <MpSelect editMode="direct" multiple clearable aria-label="Delivery stops"
    options={["Harbor", "Pier", "Hill"]} value={stops}
    renderSelected={() => <strong>Selected stops · {stops.length}</strong>}
    onValueChange={value => {
      if (Array.isArray(value)) setStops(value.filter((stop): stop is string => typeof stop === "string"));
    }}/>;
}
