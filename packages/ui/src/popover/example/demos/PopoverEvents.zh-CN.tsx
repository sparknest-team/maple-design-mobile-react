import Message from "@maple-design/ui-react/message";
import "@maple-design/ui-react/message/style";

export default function PopoverEvents() {
  return (
    <MpPopover onOpen={() => Message.info("open")} onOpened={() => Message.success("opened")}
      onClose={() => Message.warning("close")} onClosed={() => Message.error("closed")} content={
      <>
        <MpCell>选项</MpCell>
        <MpCell>选项</MpCell>
        <MpCell>选项</MpCell>
      </>
    }>
      <MpButton status="primary">注册事件</MpButton>
    </MpPopover>
  );
}
