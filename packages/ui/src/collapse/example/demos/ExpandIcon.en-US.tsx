export default function ExpandIcon() {
  return (
    <MpCollapse
      defaultValue={["1", 2]}
      expandIcon={({ expanded }) => <span>{expanded ? "▼" : "▶"}</span>}
    >
      <MpCollapse.Item
        title="Beijing Toutiao Technology Co., Ltd."
        name="1"
        expandIcon={({ expanded }) => <span>{expanded ? "^^" : "vv"}</span>}
      >
        <div>Beijing Toutiao Technology Co., Ltd.</div>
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
