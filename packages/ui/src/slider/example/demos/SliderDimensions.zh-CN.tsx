export default function SliderDimensions() {
  return (
    <div style={{ display: "grid", gap: 16 }}>
      <div>
        <p>细轨道</p>
        <MpSlider ariaLabel="细轨道示例" defaultValue={30} trackHeight={3} thumbSize={16} />
      </div>
      <div>
        <p>宽轨道</p>
        <MpSlider ariaLabel="宽轨道示例" defaultValue={30} trackHeight="10px" thumbSize="28px" />
      </div>
    </div>
  );
}
