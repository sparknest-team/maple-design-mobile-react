import { useState } from "react";
import type { InputTagValue } from "@maple-design/ui-react/input-tag";
import { enUS } from "@maple-design/ui-react/locale";

export default function InputTagSearchCreate() {
  const [value, setValue] = useState<InputTagValue>([]);
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <MpSpace direction="column" style={{ width: "100%" }} size={12}>
        <MpInputTag
          aria-label="Delivery routes"
          placeholder="Find a route or add a tag"
          value={value}
          onValueChange={setValue}
          minSearchLength={2}
          uniqueValue
          options={[
            {
              isGroup: true,
              label: "Delivery routes",
              options: [
                { value: "north", label: "North route", disabled: true },
                { value: "south", label: "South route" },
                { value: "west", label: "West route" },
              ],
            },
          ]}
        />
        <output aria-live="polite">{JSON.stringify(value)}</output>
      </MpSpace>
    </MpLocaleProvider>
  );
}
