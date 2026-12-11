export default function RateThresholdColors() {
  return (
    <div style={{ display: "grid", gap: 12 }}>
      <MpRate aria-label="统一颜色" defaultValue={4} color="#16735c" emptyColor="#657689" />
      <MpRate aria-label="分数区间颜色" defaultValue={4}
        color={{ 2: "#a43147", 4: "#12765c", 5: "#294f99" }} />
    </div>
  );
}
