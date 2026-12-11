import Message from "@maple-design/ui-react/message";
import "@maple-design/ui-react/message/style";

export default function PopoverEvents() {
  return (
    <MpPopover onOpen={() => Message.info("open")} onOpened={() => Message.success("opened")}
      onClose={() => Message.warning("close")} onClosed={() => Message.error("closed")} content={
      <>
        <MpCell>Item</MpCell>
        <MpCell>Item</MpCell>
        <MpCell>Item</MpCell>
      </>
    }>
      <MpButton status="primary">Register event</MpButton>
    </MpPopover>
  );
}
