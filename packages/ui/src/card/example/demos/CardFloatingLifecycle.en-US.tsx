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
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
          <MpButton size="sm" onClick={() => setFloating(value => !value)}>Toggle floating</MpButton>
          <MpButton size="sm" onClick={() => setActive(value => !value)}>{active ? "Suspend card" : "Resume card"}</MpButton>
          <MpButton size="sm" onClick={() => setMounted(value => !value)}>{mounted ? "Unmount card" : "Mount card"}</MpButton>
          <MpCheckbox checked={ripple} onValueChange={next => setRipple(next === true)}>Wait for ripple</MpCheckbox>
          <MpCheckbox checked={animate} onValueChange={next => setAnimate(next === true)}>Animate</MpCheckbox>
        </div>
        <div hidden={!active}>
          {mounted && <MpCard title="Floating lifecycle" floating={active && floating} onFloatingChange={setFloating}
            ripple={ripple} floatingDuration={animate ? 250 : 0}
            floatingContent={
              <div>
                <label>Draft note <MpInput editMode="direct" defaultValue="Awaiting review" /></label>{" "}
                <MpButton size="sm" onClick={() => setActive(false)}>Suspend card</MpButton>{" "}
                <MpButton size="sm" onClick={() => setMounted(false)}>Unmount card</MpButton>
              </div>
            }>
            Expand the card to inspect the draft and its focus.
          </MpCard>}
        </div>
      </section>
    </MpLocaleProvider>
  );
}
