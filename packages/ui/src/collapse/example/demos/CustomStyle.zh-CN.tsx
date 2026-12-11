export default function CustomStyle() {
  const customStyle = {
    borderRadius: "6px",
    marginBottom: "12px",
    overflow: "hidden",
  };
  return (
    <MpCollapse defaultValue={["1", 2]} bordered={false}>
      <MpCollapse.Item
        title="北京今日头条科技有限公司"
        style={customStyle}
        name="1"
      >
        <div>北京今日头条科技有限公司</div>
      </MpCollapse.Item>
      <MpCollapse.Item
        title="北京今日头条科技有限公司"
        style={customStyle}
        name={2}
      >
        <div>北京今日头条科技有限公司</div>
      </MpCollapse.Item>
      <MpCollapse.Item
        title="北京今日头条科技有限公司"
        style={customStyle}
        name="3"
      >
        <div>北京今日头条科技有限公司</div>
      </MpCollapse.Item>
    </MpCollapse>
  );
}
