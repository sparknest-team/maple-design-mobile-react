export default function SliderThumbLabels() {
  return (
    <div style={{ display: "grid", gap: 20 }}>
      <MpSlider ariaLabel="剩余时间" defaultValue={20} showTooltip="always"
        formatTooltip={value => `剩余 ${value} 分钟`} />
      <MpSlider ariaLabel="预计用时" defaultValue={30} showTooltip={false} thumbSize={30}
        renderButton={({ currentValue }) => (
          <span style={{ display: "grid", placeItems: "center", width: 30, height: 30,
            background: "Canvas", border: "1px solid currentColor", borderRadius: "50%" }}>{currentValue}</span>
        )} />
    </div>
  );
}
