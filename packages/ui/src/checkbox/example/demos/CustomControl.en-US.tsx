export default function CustomControl() {
  return <MpCheckbox defaultChecked indeterminate
    renderCheckbox={({ checked, indeterminate }) => <span aria-hidden="true">{indeterminate ? "−" : checked ? "✓" : "□"}</span>}>
    Custom checkbox mark
  </MpCheckbox>;
}
