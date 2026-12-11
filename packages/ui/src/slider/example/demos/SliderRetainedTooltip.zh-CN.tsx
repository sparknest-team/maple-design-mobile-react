import { Activity, useState } from "react";

export default function SliderRetainedTooltip() {
  const [hidden, setHidden] = useState(false);
  const [volume, setVolume] = useState(30);
  return (
    <section>
      <MpButton onClick={() => setHidden(flag => !flag)}>
        {hidden ? "恢复音量控件" : "隐藏音量控件"}
      </MpButton>
      <Activity mode={hidden ? "hidden" : "visible"}>
        <MpSlider aria-label="音量滑块" value={volume} onValueChange={next => {
          if (typeof next === "number") setVolume(next);
        }} formatTooltip={value => value + "%"} />
      </Activity>
      <p>当前音量 <output>{volume}%</output></p>
    </section>
  );
}
