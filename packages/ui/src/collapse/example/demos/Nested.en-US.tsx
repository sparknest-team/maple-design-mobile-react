export default function Nested() {
  return (
    <MpCollapse defaultValue={["1", 2]} destroyOnHide>
      <MpCollapse.Item title="Beijing Toutiao Technology Co., Ltd." name="1">
        <MpCollapse defaultValue={["1.1"]} destroyOnHide>
          <MpCollapse.Item
            title="Beijing Toutiao Technology Co., Ltd."
            name="1.1"
          >
            <div>Beijing Toutiao Technology Co., Ltd.</div>
          </MpCollapse.Item>
          <MpCollapse.Item
            title="Beijing Toutiao Technology Co., Ltd."
            name="1.2"
          >
            <div>Beijing Toutiao Technology Co., Ltd.</div>
          </MpCollapse.Item>
        </MpCollapse>
      </MpCollapse.Item>
      <MpCollapse.Item title="Beijing Toutiao Technology Co., Ltd." name={2}>
        <div>Beijing Toutiao Technology Co., Ltd.</div>
      </MpCollapse.Item>
      <MpCollapse.Item title="Beijing Toutiao Technology Co., Ltd." name="3">
        <div>Beijing Toutiao Technology Co., Ltd.</div>
      </MpCollapse.Item>
    </MpCollapse>
  );
}
