import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

const depots = [{ value: "north", label: "North depot" }, { value: "south", label: "South depot" }];

export default function SelectMenuRegions() {
  const [showOnEmpty, setShowOnEmpty] = useState(true);
  const [query, setQuery] = useState("");
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div style={{ display: "grid", gap: 8, maxWidth: 380 }}>
        <label>
          <input type="checkbox" checked={showOnEmpty} onChange={event => setShowOnEmpty(event.currentTarget.checked)} /> {"Keep the header and footer when no results match"}
        </label>
        <MpSelect editMode="direct" aria-label="Depot search with menu regions" placeholder="Search delivery depots" filterable={{ retainInputValue: true }}
          options={depots} inputValue={query} onInputValueChange={setQuery}
          header={<p style={{ margin: 0, padding: "6px 10px" }}>{"Scheduled delivery depots"}</p>}
          footer={<p style={{ margin: 0, padding: "6px 10px" }}>{"Search by depot name."}</p>}
          renderEmpty={() => <span>{"No depots match"}</span>}
          showHeaderOnEmpty={showOnEmpty} showFooterOnEmpty={showOnEmpty} />
      </div>
    </MpLocaleProvider>
  );
}
