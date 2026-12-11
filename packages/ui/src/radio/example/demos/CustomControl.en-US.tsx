export default function CustomControl() {
  return <MpRadio.Group aria-label="Shipping speed" defaultValue="standard"
    renderRadio={({ checked }) => <span aria-hidden="true">{checked ? "●" : "○"}</span>}>
    <MpRadio value="standard">Standard</MpRadio>
    <MpRadio value="express">Express</MpRadio>
  </MpRadio.Group>;
}
