export default function WatermarkMultiline() {
  return (
    <MpWatermark content={["Maple Design", "Confidential"]}>
      <div style={{ width: "100%", height: 200 }} />
    </MpWatermark>
  );
}
