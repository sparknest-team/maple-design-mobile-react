import { useState } from "react";

async function beforeChange(value: string | number) {
  if (value === 3) return false;
  if (value === 4) throw new Error("Demo: rejected selection");
  await new Promise((resolve) => setTimeout(resolve, value === 1 ? 1200 : 250));
  return true;
}

export default function TabBarGuard() {
  const [active, setActive] = useState<string | number>(0);
  return (
    <>
      <p>
        Start the slow request first (1.2 seconds), then click Fast (0.25 seconds). Only Fast is selected.
        Rejections and errors preserve the selection. Click the active tab to cancel a pending change.
      </p>
      <MpTabBar
        aria-label="Application navigation"
        value={active}
        onValueChange={setActive}
        beforeChange={beforeChange}
      >
        <MpTabBar.Item label="Home" />
        <MpTabBar.Item label="Slow" />
        <MpTabBar.Item label="Fast" />
        <MpTabBar.Item label="Reject" />
        <MpTabBar.Item label="Exception" />
      </MpTabBar>
      <p aria-live="polite">Current selection: {active}</p>
    </>
  );
}
