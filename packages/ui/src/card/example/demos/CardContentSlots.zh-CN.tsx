export default function CardContentSlots() {
  return (
    <MpCard
      topDivider
      bottomDivider
      cover={<div style={{ padding: 16 }}>自定义封面</div>}
      title={<strong>自定义标题</strong>}
      titleAction={<MpButton size="sm">更多</MpButton>}
      subtitle={<span>自定义副标题</span>}
      description={<p style={{ margin: 0 }}>自定义说明</p>}
      footer={<MpButton status="primary">确认</MpButton>}
    >
      默认正文内容
    </MpCard>
  );
}
