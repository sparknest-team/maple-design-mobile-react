export default function DestroyOnHide() {
  return (
    <MpCollapse defaultValue={["1", 2]} destroyOnHide>
      <MpCollapse.Item title="Beijing Toutiao Technology Co., Ltd." name="1">
        <div>Beijing Toutiao Technology Co., Ltd.</div>
      </MpCollapse.Item>
      <MpCollapse.Item title="Beijing Toutiao Technology Co., Ltd." name={2}>
        <div>Beijing Toutiao Technology Co., Ltd.</div>
      </MpCollapse.Item>
      <MpCollapse.Item
        title="Beijing Toutiao Technology Co., Ltd."
        name="3"
        showExpandIcon={false}
      >
        <div>Beijing Toutiao Technology Co., Ltd.</div>
      </MpCollapse.Item>
    </MpCollapse>
  );
}
