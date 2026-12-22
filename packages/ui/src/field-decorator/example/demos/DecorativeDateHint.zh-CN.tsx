import { useState } from "react";

export default function DecorativeDateHint() {
  const [hint, setHint] = useState(true);
  return (
    <section>
      <MpCheckbox checked={hint} onValueChange={next => setHint(next === true)}>
        浮动日期提示
      </MpCheckbox>
      <MpDate editMode="direct" hint={hint} placeholder="选择日期" aria-label="到达日期" />
    </section>
  );
}
