export default function HandleElevation() {
  return <MpSpace wrap>
    <MpSwitch ripple={false} handleElevation={false} aria-label="无水波和阴影" />
    <MpSwitch handleElevation={4} aria-label="带阴影的滑块" />
  </MpSpace>;
}
