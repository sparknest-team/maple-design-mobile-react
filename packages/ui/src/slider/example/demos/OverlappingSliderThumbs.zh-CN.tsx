export default function OverlappingSliderThumbs() {
  return (
    <div>
      <p>两个滑块重合时，点击较低值一侧移动下限，点击较高值一侧移动上限。</p>
      <MpSlider range defaultValue={[50, 50]} min={0} max={100} step={10}
        ariaLabel={["最低占比", "最高占比"]} showTicks showInput />
    </div>
  );
}
