import { useState } from "react";

export default function ButtonDisabled() {
  const [clicks, setClicks] = useState(0);

  return (
    <>
      {" "}
      <MpSpace wrap size="12px">
        <MpButton disabled onClick={() => setClicks((n) => n + 1)}>
          Disabled button
        </MpButton>
        <MpButton
          component="a"
          href="#blocked-button-link"
          disabled
          onClick={() => setClicks((n) => n + 1)}
        >
          Disabled link
        </MpButton>
        <MpButton
          component="a"
          href="#blocked-button-link"
          loading
          onClick={() => setClicks((n) => n + 1)}
        >
          Loading link
        </MpButton>
      </MpSpace>
      <p aria-live="polite">Blocked clicks: {clicks}</p>
    </>
  );
}
