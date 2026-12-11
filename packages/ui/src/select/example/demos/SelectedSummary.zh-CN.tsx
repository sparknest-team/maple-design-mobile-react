import { useState } from "react";

export default function SelectedSummary() {
  const [stops, setStops] = useState<string[]>(["港湾", "码头"]);
  return <MpSelect editMode="direct" multiple clearable aria-label="配送站点"
    options={["港湾", "码头", "山丘"]} value={stops}
    renderSelected={() => <strong>已选站点 · {stops.length}</strong>}
    onValueChange={value => {
      if (Array.isArray(value)) setStops(value.filter((stop): stop is string => typeof stop === "string"));
    }}/>;
}
