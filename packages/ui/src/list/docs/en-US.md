# Parcels for pickup

Reverse the list to change the pickup order.

```tsx
import { useRef, useState } from "react";
import type { ListInstance } from "@maple-design/ui-react/list";

const locations = ["Reception", "South gate", "East gate"];
const parcels = Array.from({ length: 100 }, (_, index) => ({
  id: String(index + 1).padStart(3, "0"),
  location: locations[index % locations.length],
}));
const reversedParcels = [...parcels].reverse();

export default function PickupList() {
  const list = useRef<ListInstance>(null);
  const [reversed, setReversed] = useState(false);
  const [virtual, setVirtual] = useState(true);
  return (
    <div>
      <MpCheckbox checked={virtual} onValueChange={(next) => setVirtual(next === true)}>
        Virtual scrolling
      </MpCheckbox>
      <MpList
        ref={list}
        header="Parcels for pickup"
        data={reversed ? reversedParcels : parcels}
        maxHeight={160}
        scrollbar={{ type: "track" }}
        virtualListProps={virtual ? { height: 160, estimatedSize: 40, itemKey: "id", buffer: 2 } : undefined}
        footer={
          <MpSpace wrap>
            <MpButton size="xs" onClick={() => setReversed((value) => !value)}>
              Reverse order
            </MpButton>
            <MpButton
              size="xs"
              disabled={!virtual}
              onClick={() => list.current?.scrollIntoView({ key: "075", align: "top" })}
            >
              Find parcel 075
            </MpButton>
          </MpSpace>
        }
        renderItem={({ item }) => <MpListItem prefix={item.id}>{item.location}</MpListItem>}
      />
    </div>
  );
}
```
