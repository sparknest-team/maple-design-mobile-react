import { Activity, useState } from "react";

export default function CardFloatingLifecycle() {
  const [active, setActive] = useState(true);
  const [mounted, setMounted] = useState(true);
  const [floating, setFloating] = useState(false);
  const [ripple, setRipple] = useState(true);
  const [duration, setDuration] = useState(250);

  return (
    <div>
      <MpSpace wrap>
        <MpButton onClick={() => setFloating((value) => !value)}>Float</MpButton>
        <MpButton onClick={() => setActive((value) => !value)}>Deactivate and reactivate</MpButton>
        <MpButton onClick={() => setMounted((value) => !value)}>Unmount and mount</MpButton>
        <MpButton onClick={() => setRipple((value) => !value)}>Ripple wait</MpButton>
        <MpButton onClick={() => setDuration((value) => (value ? 0 : 250))}>Zero and default duration</MpButton>
      </MpSpace>
      <p>
        Toggle floating rapidly, suspend during 500ms ripple wait or layout settlement, then activate. Old tasks must not reset a newer phase.
      </p>
      {mounted && (
        <Activity mode={active ? "visible" : "hidden"}>
          <MpCard
            floating={active && floating}
            onFloatingChange={setFloating}
            ripple={ripple}
            floatingDuration={duration}
            title="Floating lifecycle"
            floatingContent={
              <MpSpace wrap>
                <MpButton
                  onClick={(event) => {
                    event.stopPropagation();
                    setFloating(false);
                  }}
                >
                  Collapse
                </MpButton>
                <MpButton
                  onClick={(event) => {
                    event.stopPropagation();
                    setActive(false);
                  }}
                >
                  Deactivate
                </MpButton>
                <MpButton
                  onClick={(event) => {
                    event.stopPropagation();
                    setMounted(false);
                  }}
                >
                  Unmount
                </MpButton>
              </MpSpace>
            }
          >
            Card content
          </MpCard>
        </Activity>
      )}
    </div>
  );
}
