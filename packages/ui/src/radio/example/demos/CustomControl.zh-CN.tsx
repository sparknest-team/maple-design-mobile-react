export default function CustomControl() {
  return <MpRadio.Group aria-label="配送速度" defaultValue="standard"
    renderRadio={({ checked }) => <span aria-hidden="true">{checked ? "●" : "○"}</span>}>
    <MpRadio value="standard">标准</MpRadio>
    <MpRadio value="express">加急</MpRadio>
  </MpRadio.Group>;
}
