export default function TagBasicLabels() {
  return (
    <MpSpace wrap size={["2.666vmin", "2.666vmin"]}>
      <MpTag>Default</MpTag>
      <MpTag status="primary">Primary</MpTag>
      <MpTag status="info">Information</MpTag>
      <MpTag status="success">Success</MpTag>
      <MpTag status="warning">Warning</MpTag>
      <MpTag status="danger">Danger</MpTag>
      <MpTag status="secondary">Secondary</MpTag>
      <MpTag status="tertiary">Third semantic color</MpTag>
    </MpSpace>
  );
}
