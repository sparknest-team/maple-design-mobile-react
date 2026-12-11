import { enUS } from "@maple-design/ui-react/locale";

export default function OverlappingSliderThumbs() {
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div>
        <p>When the thumbs overlap, click the lower-value side to move the lower thumb or the higher-value side to move the upper thumb.</p>
        <MpSlider range defaultValue={[50, 50]} min={0} max={100} step={10}
          ariaLabel={["Minimum share", "Maximum share"]} showTicks showInput />
      </div>
    </MpLocaleProvider>
  );
}
