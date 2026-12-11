export default function TagIcons() {
  return (
    <MpSpace wrap size={["2.666vmin", "2.666vmin"]}>
      <MpTag status="success" icon={<MIconCheck />}>
        Done
      </MpTag>
      <MpTag status="info" icon={<MIconInfoCircleFill />}>
        Information
      </MpTag>
    </MpSpace>
  );
}
