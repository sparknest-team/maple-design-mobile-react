import { enUS } from "@maple-design/ui-react/locale";

export default function SliderThumbLabels() {
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div style={{ display: "grid", gap: 20 }}>
        <MpSlider ariaLabel="Time remaining" defaultValue={20} showTooltip="always"
          formatTooltip={value => `Remaining ${value} min`} />
        <MpSlider ariaLabel="Estimated duration" defaultValue={30} showTooltip={false} thumbSize={30}
          renderButton={({ currentValue }) => (
            <span style={{ display: "grid", placeItems: "center", width: 30, height: 30,
              background: "Canvas", border: "1px solid currentColor", borderRadius: "50%" }}>{currentValue}</span>
          )} />
      </div>
    </MpLocaleProvider>
  );
}
