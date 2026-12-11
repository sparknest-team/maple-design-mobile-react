import { Activity, useState } from "react";

export default function SliderRetainedTooltip() {
  const [hidden, setHidden] = useState(false);
  const [volume, setVolume] = useState(30);
  return (
    <section>
      <MpButton onClick={() => setHidden(flag => !flag)}>
        {hidden ? "Restore volume control" : "Hide volume control"}
      </MpButton>
      <Activity mode={hidden ? "hidden" : "visible"}>
        <MpSlider aria-label="Volume thumb" value={volume} onValueChange={next => {
          if (typeof next === "number") setVolume(next);
        }} formatTooltip={value => value + "%"} />
      </Activity>
      <p>Current volume <output>{volume}%</output></p>
    </section>
  );
}
