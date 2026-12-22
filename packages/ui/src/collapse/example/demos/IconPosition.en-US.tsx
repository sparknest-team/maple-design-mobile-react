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
          aria-label="Icon position"
          value={position}
          options={[
            { label: "Icon left", value: "left" },
            { label: "Icon right", value: "right" },
          ]}
          onValueChange={next => {
            if (next === "left" || next === "right") setPosition(next);
          }}
        />
        <MpCheckbox checked={!hideIcon} onValueChange={next => setHideIcon(next !== true)}>
          Show icon
        </MpCheckbox>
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
        <MpCollapse.Item
          title="Beijing Toutiao Technology Co., Ltd."
          name="2"
          disabled
        >
          <div>Beijing Toutiao Technology Co., Ltd.</div>
        </MpCollapse.Item>
        <MpCollapse.Item title="Beijing Toutiao Technology Co., Ltd." name="3">
          <div>Beijing Toutiao Technology Co., Ltd.</div>
        </MpCollapse.Item>
      </MpCollapse>
    </MpSpace>
  );
}
