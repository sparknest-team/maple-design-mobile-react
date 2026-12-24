import { useState } from "react";

export default function IconPosition() {
  const [position, setPosition] = useState<"left" | "right">("left");
  const [hideIcon, setHideIcon] = useState(false);
  return (
    <MpSpace direction="column" style={{ width: "100%" }}>
      <MpSpace>
        <MpButton onClick={() => setPosition(prev => (prev === "right" ? "left" : "right"))}>
          {position === "right" ? "Icon left" : "Icon right"}
        </MpButton>
        <MpButton onClick={() => setHideIcon(prev => !prev)}>
          {hideIcon ? "Show icon" : "Hide icon"}
        </MpButton>
      </MpSpace>
      <MpCollapse
        defaultValue={["1"]}
        expandIconPosition={position}
        showExpandIcon={!hideIcon}
      >
        <MpCollapse.Item
          title="Beijing Toutiao Technology Co., Ltd."
          name="1"
          extra={<MpTag size="sm">city</MpTag>}
        >
          <div>Beijing Toutiao Technology Co., Ltd.</div>
        </MpCollapse.Item>
        <MpCollapse.Item title="Beijing Toutiao Technology Co., Ltd." name="2" disabled>
          <div>Beijing Toutiao Technology Co., Ltd.</div>
        </MpCollapse.Item>
        <MpCollapse.Item title="Beijing Toutiao Technology Co., Ltd." name="3">
          <div>Beijing Toutiao Technology Co., Ltd.</div>
        </MpCollapse.Item>
      </MpCollapse>
    </MpSpace>
  );
}
