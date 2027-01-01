import { useState } from "react";
import type { MapValue } from "@maple-design/ui-react";

export default function FormStatesDemo() {
  const [variant, setVariant] = useState<"outline" | "filled" | "standard">("outline");
  const [place, setPlace] = useState<MapValue | null>({
    longitude: 121.4737,
    latitude: 31.2304,
    name: "上海研发中心",
    address: "上海市黄浦区人民大道200号",
  });

  return (
    <MpSpace direction="column">
      <MpRadioGroup
        aria-label="外观变体"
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
