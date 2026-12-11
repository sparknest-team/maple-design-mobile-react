import { useState } from "react";

export default function DecorativeDateHint() {
  const [hint, setHint] = useState(true);
  return (
    <section>
      <label>
        <input type="checkbox" checked={hint} onChange={event => setHint(event.target.checked)} />
        浮动日期提示
      </label>
      <MpDate editMode="direct" hint={hint} placeholder="选择日期" aria-label="到达日期" />
    </section>
  );
}
