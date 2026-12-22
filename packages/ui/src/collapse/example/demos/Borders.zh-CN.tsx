import { useState } from "react";

export default function Borders() {
  const [divider, setDivider] = useState(true);
  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="border-less"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>
          <span>无边框模式</span>
        </h4>
        <MpCollapse defaultValue={["1"]} bordered={false}>
          <MpCollapse.Item
            title="北京今日头条科技有限公司"
            name="1"
          >
            <div>北京今日头条科技有限公司</div>
          </MpCollapse.Item>
          <MpCollapse.Item
            title="北京今日头条科技有限公司"
            name="2"
            disabled
          >
            <div>北京今日头条科技有限公司</div>
          </MpCollapse.Item>
          <MpCollapse.Item
            title="北京今日头条科技有限公司"
            name="3"
          >
            <div>北京今日头条科技有限公司</div>
          </MpCollapse.Item>
        </MpCollapse>
      </section>
      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="divider"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>
          <span>分割线</span>
        </h4>
        <MpSpace
          direction="column"
          style={{
            width: "100%",
          }}
        >
          <MpCheckbox checked={divider} onValueChange={next => setDivider(next === true)}>
            显示分隔线
          </MpCheckbox>
          <MpCollapse defaultValue={[]} divider={divider}>
            <MpCollapse.Item
              title="北京今日头条科技有限公司"
              name="1"
            >
              <div>北京今日头条科技有限公司</div>
            </MpCollapse.Item>
            <MpCollapse.Item
              title="北京今日头条科技有限公司"
              name="2"
            >
              <div>北京今日头条科技有限公司</div>
            </MpCollapse.Item>
            <MpCollapse.Item
              title="北京今日头条科技有限公司"
              name="3"
            >
              <div>北京今日头条科技有限公司</div>
            </MpCollapse.Item>
          </MpCollapse>
        </MpSpace>
      </section>
    </div>
  );
}
