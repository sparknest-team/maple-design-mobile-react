export default function DividerVertical() {
  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", minHeight: 40 }}>
        <span>之前</span>
        <MpDivider orientation="vertical" />
        <span>中间</span>
        <MpDivider orientation="vertical" type="dashed" />
        <span>之后</span>
      </div>
      <div style={{ display: "flex", height: 160 }}>
        <MpDivider
          orientation="vertical"
          textAlign="start"
          description="起点"
        />
        <MpDivider orientation="vertical" description="居中" />
        <MpDivider orientation="vertical" textAlign="end" description="终点" />
      </div>
    </div>
  );
}
