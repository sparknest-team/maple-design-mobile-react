import { useState } from "react";

export default function SwipeCellLoading() {
  const [loading, setLoading] = useState(false);
  function beforeWait() {
    return new Promise<boolean>(resolve => setTimeout(() => resolve(true), 800));
  }
  return (
    <MpSpace direction="column" size={16} style={{ width: "100%" }}>
      <MpForm layout="vertical">
        <MpForm.Item label="Loading">
          <MpSwitch aria-label="Loading" value={loading} onChange={value => setLoading(value === true)} />
        </MpForm.Item>
      </MpForm>
      <MpSwipeCell beforeClose={beforeWait} loading={loading} rightWidth={80} right={<MpButton>Delete</MpButton>}>
        <p>Swipe left</p>
      </MpSwipeCell>
      <p>Set loading explicitly with the switch. Turn it off, then close the cell to see the automatic loading indicator while the guard is pending.</p>
    </MpSpace>
  );
}
