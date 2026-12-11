export default function HandleElevation() {
  return <MpSpace wrap>
    <MpSwitch ripple={false} handleElevation={false} aria-label="No ripple or shadow" />
    <MpSwitch handleElevation={4} aria-label="Elevated handle" />
  </MpSpace>;
}
