import { useState } from "react";

const rows = Array.from({ length: 18 }, (_, index) => String(index + 1).padStart(3, "0"));

export default function BoundedScroll() {
  const [native, setNative] = useState(false);
  const [top, setTop] = useState(0);

  return (
    <div>
      <label>
        <input type="checkbox" checked={native} onChange={event => { setNative(event.target.checked); setTop(0); }} />
        使用原生滚动条
      </label>
      <MpList
        data={rows}
        maxHeight="8rem"
        scrollbar={native ? false : { type: "track" }}
        onScroll={event => setTop(Math.round((event.target as HTMLElement).scrollTop))}
        renderItem={({ item }) => <MpListItem key={item}>包裹 {item}</MpListItem>}
      />
      <output>滚动位置 {top}px</output>
    </div>
  );
}
