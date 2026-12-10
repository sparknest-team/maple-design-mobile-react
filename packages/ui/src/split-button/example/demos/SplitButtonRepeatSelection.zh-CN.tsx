import { useState } from "react";
import Message from "@maple-design/ui-react/message";

export default function SplitButtonRepeatSelection() {
  const [lastAction, setLastAction] = useState("");

  return (
    <MpSpace direction="column" align="flex-start">
      <MpSplitButton
        placement="bottom-start"
        offsetY={8}
        popupMaxHeight={160}
        hideOnSelect={false}
        onClick={() => setLastAction("publish")}
        onSelect={(value, option) => {
          setLastAction(String(value));
          Message.info(String(option.label));
        }}
        content={
          <>
            <MpMenuOption label="保存草稿" value="draft" />
            <MpMenuOption label="保存并发布" value="publish" />
            <MpMenuOption label="暂无权限" value="restricted" disabled />
          </>
        }
      >
        选择操作
      </MpSplitButton>
      <span aria-live="polite">最近操作: {lastAction || "暂无操作"}</span>
      <span>选择后菜单保持展开，可连续选择；点击外部关闭。</span>
    </MpSpace>
  );
}
