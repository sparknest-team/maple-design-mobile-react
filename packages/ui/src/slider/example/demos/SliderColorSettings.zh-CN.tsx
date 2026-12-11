export default function SliderColorSettings() {
  return (
    <MpSlider ariaLabel="目标进度" defaultValue={65} showTooltip="always"
      activeColor="#3a617f" trackColor="#dce8ef" thumbColor="#133344"
      labelColor="#133344" labelTextColor="#ffffff" formatTooltip={n => n + "%"} />
  );
}
