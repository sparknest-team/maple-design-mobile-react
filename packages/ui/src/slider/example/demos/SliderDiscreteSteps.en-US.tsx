import { enUS } from "@maple-design/ui-react/locale";

export default function SliderDiscreteSteps() {
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div style={{ display: "grid", gap: 16 }}>
        <div>
          <p>Adjust by 5 points</p>
          <MpSlider ariaLabel="Estimated score" defaultValue={10} max={30} step={5} showTicks showInput />
        </div>
        <div>
          <p>The off-grid endpoint is selectable</p>
          <MpSlider ariaLabel="Resource multiplier" defaultValue={0.6} max={1} step="3e-1" showInput showTicks />
        </div>
      </div>
    </MpLocaleProvider>
  );
}
