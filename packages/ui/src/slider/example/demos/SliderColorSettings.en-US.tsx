import { enUS } from "@maple-design/ui-react/locale";

export default function SliderColorSettings() {
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <MpSlider ariaLabel="Target progress" defaultValue={65} showTooltip="always"
        activeColor="#3a617f" trackColor="#dce8ef" thumbColor="#133344"
        labelColor="#133344" labelTextColor="#ffffff" formatTooltip={n => n + "%"} />
    </MpLocaleProvider>
  );
}
