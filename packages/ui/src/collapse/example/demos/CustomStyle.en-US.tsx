export default function CustomStyle() {
  const customStyle = {
    borderRadius: "6px",
    marginBottom: "12px",
    overflow: "hidden",
  };
  return (
    <MpCollapse defaultValue={["1", 2]} bordered={false}>
      <MpCollapse.Item
        title="Beijing Toutiao Technology Co., Ltd."
        style={customStyle}
        name="1"
      >
        <div>Beijing Toutiao Technology Co., Ltd.</div>
      </MpCollapse.Item>
      <MpCollapse.Item
        title="Beijing Toutiao Technology Co., Ltd."
        style={customStyle}
        name={2}
      >
        <div>Beijing Toutiao Technology Co., Ltd.</div>
      </MpCollapse.Item>
      <MpCollapse.Item
        title="Beijing Toutiao Technology Co., Ltd."
        style={customStyle}
        name="3"
      >
        <div>Beijing Toutiao Technology Co., Ltd.</div>
      </MpCollapse.Item>
    </MpCollapse>
  );
}
