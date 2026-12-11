export default function DividerVertical() {
  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", minHeight: 40 }}>
        <span>Before</span>
        <MpDivider orientation="vertical" />
        <span>Middle</span>
        <MpDivider orientation="vertical" type="dashed" />
        <span>After</span>
      </div>
      <div style={{ display: "flex", height: 160 }}>
        <MpDivider
          orientation="vertical"
          textAlign="start"
          description="Start"
        />
        <MpDivider orientation="vertical" description="Center" />
        <MpDivider orientation="vertical" textAlign="end" description="End" />
      </div>
    </div>
  );
}
