import { useState } from "react";

export default function IconPosition() {
  const [hideIcon, setHideIcon] = useState(false);
  const [position, setPosition] = useState<"left" | "right">("left");
  return (
    <MpSpace direction="column" style={{ width: "100%" }}>
      <MpSpace wrap align="center">
        <MpRadio.Group
          variant="enclosed"
          size="sm"
          aria-label="图标位置"
          value={position}
          options={[
            { label: "图标居左", value: "left" },
            { label: "图标居右", value: "right" },
          ]}
          onValueChange={next => {
            if (next === "left" || next === "right") setPosition(next);
          }}
        />
        <MpCheckbox checked={!hideIcon} onValueChange={next => setHideIcon(next !== true)}>
          显示图标
        </MpCheckbox>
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
        <MpCollapse.Item
          title="北京今日头条科技有限公司"
          name="2"
          disabled
        >
          <div>北京今日头条科技有限公司</div>
        </MpCollapse.Item>
        <MpCollapse.Item title="北京今日头条科技有限公司" name="3">
          <div>北京今日头条科技有限公司</div>
        </MpCollapse.Item>
      </MpCollapse>
    </MpSpace>
  );
}
