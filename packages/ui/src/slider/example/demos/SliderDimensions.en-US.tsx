import { enUS } from "@maple-design/ui-react/locale";

export default function SliderDimensions() {
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div style={{ display: "grid", gap: 16 }}>
        <div>
          <p>Thin track</p>
          <MpSlider ariaLabel="Thin track example" defaultValue={30} trackHeight={3} thumbSize={16} />
        </div>
        <div>
          <p>Wide track</p>
          <MpSlider ariaLabel="Wide track example" defaultValue={30} trackHeight="10px" thumbSize="28px" />
        </div>
      </div>
    </MpLocaleProvider>
  );
}
