import { useState } from "react";
import Message from "@maple-design/ui-react/message";

export default function SplitButtonControlledMenu() {
  const [open, setOpen] = useState(false);

  return (
    <MpSpace direction="column" align="flex-start">
      <MpSpace wrap>
        <MpButton
          onClick={event => {
            event.stopPropagation();
            setOpen(true);
          }}
        >
          展开菜单
        </MpButton>
        <MpButton
          onClick={event => {
            event.stopPropagation();
            setOpen(false);
          }}
        >
          关闭菜单
        </MpButton>
      </MpSpace>
      <MpSplitButton
        open={open}
        onOpenChange={setOpen}
        onClick={() => Message.info("发布成功")}
        onSelect={(_value, option) => Message.info(String(option.label))}
        content={
          <>
            <MpMenuOption label="保存草稿" value="draft" />
            <MpMenuOption label="保存并发布" value="publish" />
            <MpMenuOption label="暂无权限" value="restricted" disabled />
          </>
        }
      >
        发布
      </MpSplitButton>
      <span aria-live="polite">{open ? "已展开" : "已关闭"}</span>
    </MpSpace>
  );
}
