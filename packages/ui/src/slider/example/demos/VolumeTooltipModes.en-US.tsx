import { enUS } from "@maple-design/ui-react/locale";

export default function VolumeTooltipModes() {
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div style={{ display: "grid", gap: 20 }}>
        <div>
          <p>Show on focus or drag</p>
          <MpSlider ariaLabel="Playback volume" defaultValue={35}
            formatTooltip={volume => volume + "%"} />
        </div>
        <div>
          <p>Always visible</p>
          <MpSlider ariaLabel="Preview volume" defaultValue={60} showTooltip="always"
            formatTooltip={volume => volume + "%"} />
        </div>
        <div>
          <p>Show value inside the thumb</p>
          <MpSlider ariaLabel="Recording volume" defaultValue={25} showTooltip={false}
            activeColor="#006f73" thumbSize={30}
            renderButton={({ currentValue }) => (
              <span style={{ display: "grid", placeItems: "center", width: 30, height: 30,
                borderRadius: "50%", border: "1px solid currentColor", background: "Canvas" }}>
                {currentValue}
              </span>
            )} />
        </div>
      </div>
    </MpLocaleProvider>
  );
}
