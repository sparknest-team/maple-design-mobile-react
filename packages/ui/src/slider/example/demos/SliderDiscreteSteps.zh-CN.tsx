export default function SliderDiscreteSteps() {
  return (
    <div style={{ display: "grid", gap: 16 }}>
      <div>
        <p>每次增加 5 分</p>
        <MpSlider ariaLabel="预估分数" defaultValue={10} max={30} step={5} showTicks showInput />
      </div>
      <div>
        <p>非整步长的终点也可选</p>
        <MpSlider ariaLabel="资源倍率" defaultValue={0.6} max={1} step="3e-1" showInput showTicks />
      </div>
    </div>
  );
}
