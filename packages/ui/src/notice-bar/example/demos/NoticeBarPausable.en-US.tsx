import { useState } from "react";

export default function NoticeBarPausable() {
  const [paused, setPaused] = useState(false);
  return (
    <MpNoticeBar
      scrollable
      paused={paused}
      text="This notice can be paused so you can continue reading."
      action={
        <MpButton
          htmlType="button"
          variant="text"
          aria-pressed={paused}
          onClick={() => setPaused(value => !value)}
        >
          {paused ? "Resume scrolling" : "Pause scrolling"}
        </MpButton>
      }
    />
  );
}
