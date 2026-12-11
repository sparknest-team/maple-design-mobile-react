import { useState } from "react";
import Message from "@maple-design/ui-react/message";
import "@maple-design/ui-react/message/style";

export default function DraftNotifications() {
  const [open, setOpen] = useState(false);
  return <section>
    <MpButton onClick={() => Message.info({
      content: "将指针移入消息可暂停自动关闭", duration: 3000, pauseOnHover: true,
    })}>试试悬停暂停</MpButton>
    <MpButton onClick={() => setOpen(true)}>预览通知</MpButton>
    <Message.Component open={open} onOpenChange={setOpen} popupContainer={false} overlay loading variant="standard"
      content="正在预览这份草稿" status="primary" duration={0} closable closeButtonAriaLabel="关闭通知" />
    <MpButton onClick={() => Message.success({
      id: "draft-saved", content: "草稿已保存", duration: 5000,
      closable: true, closeButtonAriaLabel: "关闭通知", resetOnUpdate: true,
    })}>保存草稿</MpButton>
  </section>;
}
