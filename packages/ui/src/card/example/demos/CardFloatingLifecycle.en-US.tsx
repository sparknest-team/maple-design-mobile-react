import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

export default function CardFloatingLifecycle() {
  const [active, setActive] = useState(true);
  const [mounted, setMounted] = useState(true);
  const [floating, setFloating] = useState(false);
  const [ripple, setRipple] = useState(true);
  const [animate, setAnimate] = useState(true);
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <section>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          <button type="button" onClick={() => setFloating(value => !value)}>Toggle floating</button>
          <button type="button" onClick={() => setActive(value => !value)}>{active ? "Suspend card" : "Resume card"}</button>
          <button type="button" onClick={() => setMounted(value => !value)}>{mounted ? "Unmount card" : "Mount card"}</button>
          <label><input type="checkbox" checked={ripple} onChange={event => setRipple(event.target.checked)} /> Wait for ripple</label>
          <label><input type="checkbox" checked={animate} onChange={event => setAnimate(event.target.checked)} /> Animate</label>
        </div>
        <div hidden={!active}>
          {mounted && <MpCard title="Floating lifecycle" floating={active && floating} onFloatingChange={setFloating}
            ripple={ripple} floatingDuration={animate ? 250 : 0}
            floatingContent={
              <div>
                <label>Draft note <input defaultValue="Awaiting review" /></label>{" "}
                <button type="button" onClick={() => setActive(false)}>Suspend card</button>{" "}
                <button type="button" onClick={() => setMounted(false)}>Unmount card</button>
              </div>
            }>
            Expand the card to inspect the draft and its focus.
          </MpCard>}
        </div>
      </section>
    </MpLocaleProvider>
  );
}
