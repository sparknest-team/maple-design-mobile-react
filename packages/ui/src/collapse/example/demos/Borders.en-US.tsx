import { useState } from "react";

export default function Borders() {
  const [divider, setDivider] = useState(true);
  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="border-less"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>Borderless</h4>
        <MpCollapse defaultValue={["1"]} bordered={false}>
          <MpCollapse.Item
            title="Beijing Toutiao Technology Co., Ltd."
            name="1"
          >
            <div>Beijing Toutiao Technology Co., Ltd.</div>
          </MpCollapse.Item>
          <MpCollapse.Item
            title="Beijing Toutiao Technology Co., Ltd."
            name="2"
            disabled
          >
            <div>Beijing Toutiao Technology Co., Ltd.</div>
          </MpCollapse.Item>
          <MpCollapse.Item
            title="Beijing Toutiao Technology Co., Ltd."
            name="3"
          >
            <div>Beijing Toutiao Technology Co., Ltd.</div>
          </MpCollapse.Item>
        </MpCollapse>
      </section>
      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="divider"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>Divider</h4>
        <MpSpace
          direction="column"
          style={{
            width: "100%",
          }}
        >
          <MpCheckbox checked={divider} onValueChange={next => setDivider(next === true)}>
            Show divider
          </MpCheckbox>
          <MpCollapse defaultValue={[]} divider={divider}>
            <MpCollapse.Item
              title="Beijing Toutiao Technology Co., Ltd."
              name="1"
            >
              <div>Beijing Toutiao Technology Co., Ltd.</div>
            </MpCollapse.Item>
            <MpCollapse.Item
              title="Beijing Toutiao Technology Co., Ltd."
              name="2"
            >
              <div>Beijing Toutiao Technology Co., Ltd.</div>
            </MpCollapse.Item>
            <MpCollapse.Item
              title="Beijing Toutiao Technology Co., Ltd."
              name="3"
            >
              <div>Beijing Toutiao Technology Co., Ltd.</div>
            </MpCollapse.Item>
          </MpCollapse>
        </MpSpace>
      </section>
    </div>
  );
}
