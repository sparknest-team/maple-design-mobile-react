export default function CollapseDemo() {
  return (
    <MpCollapse defaultValue={["1", 2]}>
      <MpCollapse.Item title="北京今日头条科技有限公司" name="1">
        <div>北京今日头条科技有限公司</div>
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
