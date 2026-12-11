export default function Nested() {
  return (
    <MpCollapse defaultValue={["1", 2]} destroyOnHide>
      <MpCollapse.Item title="北京今日头条科技有限公司" name="1">
        <MpCollapse defaultValue={["1.1"]} destroyOnHide>
          <MpCollapse.Item
            title="北京今日头条科技有限公司"
            name="1.1"
          >
            <div>北京今日头条科技有限公司</div>
          </MpCollapse.Item>
          <MpCollapse.Item
            title="北京今日头条科技有限公司"
            name="1.2"
          >
            <div>北京今日头条科技有限公司</div>
          </MpCollapse.Item>
        </MpCollapse>
      </MpCollapse.Item>
      <MpCollapse.Item title="北京今日头条科技有限公司" name={2}>
        <div>北京今日头条科技有限公司</div>
      </MpCollapse.Item>
      <MpCollapse.Item title="北京今日头条科技有限公司" name="3">
        <div>北京今日头条科技有限公司</div>
      </MpCollapse.Item>
    </MpCollapse>
  );
}
