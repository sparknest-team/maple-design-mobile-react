import { Activity, useLayoutEffect, useRef, useState } from "react";
import type { ListInstance } from "@maple-design/ui-react/list";

const rows = Array.from({ length: 100 }, (_, index) => ({
  key: index + 1,
  label: "包裹" + " " + (index + 1),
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
          {visible ? "隐藏列表" : "恢复列表位置"}
        </button>
        <button type="button" disabled={!visible} onClick={() => list.current?.scrollIntoView({ key: 50 })}>
          定位包裹 50
        </button>
        <button type="button" disabled={visible} onClick={() => { setNextParcel(80); setVisible(true); }}>
          恢复并定位包裹 80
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
