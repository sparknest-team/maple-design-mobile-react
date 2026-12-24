export default function CardCustomHeader() {
  return (
    <MpCard
      title="回退标题"
      header={
        <header style={{ padding: 16 }}>
          <strong>自定义头部</strong>
          <p style={{ margin: "4px 0 0" }}>替换默认的标题与副标题区域。</p>
        </header>
      }
    >
      卡片内容
    </MpCard>
  );
}
