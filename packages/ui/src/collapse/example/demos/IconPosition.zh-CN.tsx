import { useState } from "react";

export default function IconPosition() {
  const [position, setPosition] = useState<"left" | "right">("left");
  const [hideIcon, setHideIcon] = useState(false);
  return (
    <MpSpace direction="column" style={{ width: "100%" }}>
      <MpSpace>
        <MpButton onClick={() => setPosition(prev => (prev === "right" ? "left" : "right"))}>
          {position === "right" ? "图标居左" : "图标居右"}
        </MpButton>
        <MpButton onClick={() => setHideIcon(prev => !prev)}>
          {hideIcon ? "显示图标" : "隐藏图标"}
        </MpButton>
      </MpSpace>
      <MpCollapse
        defaultValue={["1"]}
        expandIconPosition={position}
        showExpandIcon={!hideIcon}
      >
        <MpCollapse.Item
          title="北京今日头条科技有限公司"
          name="1"
          extra={<MpTag size="sm">城市</MpTag>}
        >
          <div>北京今日头条科技有限公司</div>
        </MpCollapse.Item>
        <MpCollapse.Item title="北京今日头条科技有限公司" name="2" disabled>
          <div>北京今日头条科技有限公司</div>
        </MpCollapse.Item>
        <MpCollapse.Item title="北京今日头条科技有限公司" name="3">
          <div>北京今日头条科技有限公司</div>
        </MpCollapse.Item>
      </MpCollapse>
    </MpSpace>
  );
}
