import Message from "@maple-design/ui-react/message";
import "@maple-design/ui-react/message/style";

export default function TooltipEvents() {
  return (
    <MpTooltip content="Tooltip"
      onOpen={() => Message.info("open")} onOpened={() => Message.success("opened")}
      onClose={() => Message.warning("close")} onClosed={() => Message.error("closed")}>
      <MpButton status="primary">Register event</MpButton>
    </MpTooltip>
  );
}
