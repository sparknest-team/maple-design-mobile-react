import { useState } from "react";
import type { MapValue } from "@maple-design/ui-react";

export default function FormStatesDemo() {
  const [variant, setVariant] = useState<"outline" | "filled" | "standard">("outline");
  const [place, setPlace] = useState<MapValue | null>({
    longitude: 121.4737,
    latitude: 31.2304,
    name: "Shanghai R&D Center",
    address: "200 Renmin Avenue, Huangpu District, Shanghai",
  });

  return (
    <MpSpace direction="column">
      <MpRadioGroup
        aria-label="Variant"
        value={variant}
        onChange={next => setVariant(next as "outline" | "filled" | "standard")}
        options={[
          { label: "outline", value: "outline" },
          { label: "filled", value: "filled" },
          { label: "standard", value: "standard" },
        ]}
      />
      <MpMapSelect
        value={place}
        onChange={setPlace}
        editMode="direct"
        variant={variant}
        showName
        clearable
        emptyValue={null}
      />
      <MpMapSelect value={place} editMode="direct" variant={variant} readOnly />
      <MpMapSelect value={place} editMode="direct" variant={variant} disabled />
      <MpMapSelect
        value={place}
        readPretty
        showName
        renderRead={({ text, coordinates }) => (
          <span>
            {text}
            {coordinates ? ` [${coordinates[0]}, ${coordinates[1]}]` : ""}
          </span>
        )}
      />
    </MpSpace>
  );
}
