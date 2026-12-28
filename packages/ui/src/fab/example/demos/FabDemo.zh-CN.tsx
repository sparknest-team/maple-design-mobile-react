import { useState } from "react";
import Message from "@maple-design/ui-react/message";
import "@maple-design/ui-react/message/style";

export default function FabDemo() {
  const [open, setOpen] = useState(false);
  function runAction(label: string) {
    Message.info(label);
    setOpen(false);
  }
  return (
    <div
      style={{
        position: "relative",
        minHeight: 250,
        overflow: "hidden",
        border: "1px dashed var(--mp-sys-color-border-default)",
        borderRadius: 8,
        padding: 16,
        boxSizing: "border-box",
      }}
    >
      <p
        style={{
          maxWidth: "calc(100% - 72px)",
          margin: 0,
          color: "var(--mp-sys-color-content-tertiary)",
          fontSize: 13,
          lineHeight: 1.5,
        }}
      >
        点击悬浮按钮展开或收起，点击动作按钮查看提示。下方参数实时生效。
      </p>
      <MpFab
        fixed={false}
        popupContainer={false}
        open={open}
        onOpenChange={setOpen}
        status="primary"
      >
        <MpButton
          status="info"
          variant="tonal"
          elevation={false}
          aria-label="查看用户"
          icon={<MIconUserCircleFill />}
          onClick={() => runAction("查看用户")}
        />
        <MpButton
          status="success"
          variant="tonal"
          elevation={false}
          aria-label="标记完成"
          icon={<MIconCheckboxMarkedCircleFill />}
          onClick={() => runAction("标记完成")}
        />
        <MpButton
          status="warning"
          variant="tonal"
          elevation={false}
          aria-label="发送提醒"
          icon={<MIconBellFill />}
          onClick={() => runAction("发送提醒")}
        />
      </MpFab>
    </div>
  );
}
