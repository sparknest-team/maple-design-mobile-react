import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

const months = Array.from({ length: 12 }, (_, index) => ({
  value: index + 1,
  label: `Month ${index + 1}`,
}));
const options = [{ value: "month", label: "Export by month", children: months }, ...months];

export default function NestedMenuHeight() {
  const [limit, setLimit] = useState(true);
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
        <label><input type="checkbox" checked={limit} onChange={event => setLimit(event.target.checked)} />
          Limit to 144 pixels</label>
        <MpMenu options={options} popupMaxHeight={limit ? 144 : false} submenuTrigger="click">
          <MpButton>Choose a month</MpButton>
        </MpMenu>
      </div>
    </MpLocaleProvider>
  );
}
