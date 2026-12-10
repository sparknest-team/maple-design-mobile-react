import { useState } from "react";

const allStops = Array.from({length: 200}, (_, index) => "Stop " + (index + 1));

export default function DeliveryStops() {
  const [stops, setStops] = useState<string[]>(["Estuary"]);
  return <section>
    <MpSelect multiple aria-label="Delivery stops" value={stops}
      header="Choose stops, then open the selected count to review or remove them."
      renderEmpty={() => "No matching delivery stops"} onValueChange={value => {
      if (Array.isArray(value)) setStops(value.filter((stop): stop is string => typeof stop === "string"));
    }}>
      <MpSelect.OptGroup label="Coastal route" renderLabel={() => <strong>Coastal route · 2 stops</strong>}>
        <MpSelect.Option value="Estuary">Estuary</MpSelect.Option>
        <MpSelect.Option value="Harbor" icon={<span aria-hidden="true">⚓</span>} suffix={<small>Ferry</small>}>Harbor</MpSelect.Option>
      </MpSelect.OptGroup>
    </MpSelect>
    <output aria-label="Confirmed stops">{stops.join(" · ")}</output>
    <MpSelect editMode="direct" filterable openTriggerTarget="icon"
      renderArrowIcon={({ menuOpen }) => <span aria-hidden="true">{menuOpen ? "▴" : "▾"}</span>}
      renderSearchIcon={() => <span aria-hidden="true">⌕</span>}
      renderClearIcon={({ buttonProps }) => <button {...buttonProps} aria-label="Clear delivery stop">×</button>} aria-label="Search 200 stops" placeholder="Search 200 stops"
      options={allStops} defaultValue={allStops[199]} virtualListProps={{height: 160, estimatedSize: 36, buffer: 2}}/>
  </section>;
}
