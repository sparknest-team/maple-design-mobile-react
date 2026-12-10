export default function TagIcons() {
  return (
    <MpSpace wrap size={["2.666vmin", "2.666vmin"]}>
      <MpTag status="success" icon={<MIconCheck />}>
        完成
      </MpTag>
      <MpTag status="info" icon={<MIconInfoCircleFill />}>
        信息
      </MpTag>
    </MpSpace>
  );
}
