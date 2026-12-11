import { Activity, useLayoutEffect, useRef, useState } from "react";
import type { ListInstance } from "@maple-design/ui-react/list";

const rows = Array.from({ length: 100 }, (_, index) => ({
  key: index + 1,
  label: "Parcel" + " " + (index + 1),
}));

export default function ListLifecycle() {
  const list = useRef<ListInstance>(null);
  const [visible, setVisible] = useState(true);
  const [nextParcel, setNextParcel] = useState<number | null>(null);

  useLayoutEffect(() => {
    if (visible && nextParcel !== null) {
      list.current?.scrollIntoView({ key: nextParcel, align: "top" });
    }
  }, [visible, nextParcel]);

  return (
    <div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        <button type="button" onClick={() => { setNextParcel(null); setVisible(value => !value); }}>
          {visible ? "Hide list" : "Restore position"}
        </button>
        <button type="button" disabled={!visible} onClick={() => list.current?.scrollIntoView({ key: 50 })}>
          Find parcel 50
        </button>
        <button type="button" disabled={visible} onClick={() => { setNextParcel(80); setVisible(true); }}>
          Restore and find parcel 80
        </button>
      </div>
      <Activity mode={visible ? "visible" : "hidden"}>
        <MpList ref={list} data={rows}
          virtualListProps={{ height: 144, fixedSize: true, estimatedSize: 36, buffer: 1 }}
          renderItem={({ item, index }) => (
            <MpListItem aria-posinset={index + 1} aria-setsize={rows.length} style={{ height: 36, minWidth: 480 }}>
              {item.label}
            </MpListItem>
          )}
        />
      </Activity>
    </div>
  );
}
