import { useState } from "react";

export default function NoticeBarPausable() {
  const [paused, setPaused] = useState(false);
  return (
    <MpNoticeBar
      scrollable
      paused={paused}
      text="这是一条较长的通知，您可以暂停滚动后继续阅读。"
      action={
        <MpButton
          htmlType="button"
          variant="text"
          aria-pressed={paused}
          onClick={() => setPaused(value => !value)}
        >
          {paused ? "继续滚动" : "暂停滚动"}
        </MpButton>
      }
    />
  );
}
