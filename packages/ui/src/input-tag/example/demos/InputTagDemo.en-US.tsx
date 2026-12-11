import { useState } from "react";
import type { InputTagValue } from "@maple-design/ui-react/input-tag";

export default function DeliveryCities() {
  const [cities, setCities] = useState<InputTagValue>(["Shanghai"]);
  const [query, setQuery] = useState("");
  const [dialog, setDialog] = useState(false);

  return (
    <MpSpace direction="column" style={{ width: "100%" }} size={12}>
      <MpCheckbox checked={dialog} onValueChange={checked => setDialog(Boolean(checked))}>
        Edit in a dialog
      </MpCheckbox>
      <MpInputTag
        aria-label="Delivery cities"
        placeholder="Search or add a city"
        hint={false}
        editMode={dialog ? "popup" : "direct"}
        value={cities}
        onValueChange={setCities}
        inputValue={query}
        onInputValueChange={setQuery}
        clearable
        uniqueValue
        options={[{ isGroup: true, label: "East China", options: ["Shanghai", "Hangzhou", "Suzhou"] }]}
      />
      <div>
        <MpButton
          size="sm"
          variant="outline"
          onMouseDown={event => event.preventDefault()}
          onClick={() => setQuery("Hangzhou")}
        >
          Search for Hangzhou
        </MpButton>
      </div>
    </MpSpace>
  );
}
