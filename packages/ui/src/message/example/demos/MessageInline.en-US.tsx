import { useState } from "react";
import Message from "@maple-design/ui-react/message";
import "@maple-design/ui-react/message/style";

export default function MessageInline() {
  const [basic, setBasic] = useState(false);
  const [action, setAction] = useState(false);
  const [bottom, setBottom] = useState(false);
  const [timed, setTimed] = useState(false);
  const [customIcon, setCustomIcon] = useState(false);
  const [centered, setCentered] = useState(false);
  const [closable, setClosable] = useState(false);

  return <>
    <MpSpace direction="column" size={["3vmin", "4vmin"]}>
      <MpButton status="primary" block onClick={() => setBasic(open => !open)}>Basic usage</MpButton>
      <MpButton status="primary" block onClick={() => setAction(open => !open)}>Actions</MpButton>
      <MpButton status="primary" block onClick={() => setBottom(open => !open)}>Show at the bottom</MpButton>
      <MpButton status="primary" block onClick={() => setTimed(open => !open)}>Display duration</MpButton>
      <MpButton status="primary" block onClick={() => setCustomIcon(open => !open)}>Custom icon</MpButton>
      <MpButton status="primary" block onClick={() => setCentered(open => !open)}>Centered</MpButton>
      <MpButton status="primary" block onClick={() => setClosable(open => !open)}>closable</MpButton>
    </MpSpace>
    <div className="message-demo">
      <Message.Component open={basic} onOpenChange={setBasic}>
        This is a notification
      </Message.Component>
      <Message.Component open={bottom} onOpenChange={setBottom} position="bottom"
        action={<MpButton status="primary" elevation={false} size="sm" onClick={() => setBottom(false)}>Close</MpButton>}>
        This is a notification
      </Message.Component>
      <Message.Component open={action} onOpenChange={setAction} duration={0}
        action={<MpButton status="primary" elevation={false} size="sm" onClick={() => setAction(false)}>Close</MpButton>}>
        This is a notification
      </Message.Component>
      <Message.Component open={timed} onOpenChange={setTimed} duration={1000}>
        This message closes after one second.
      </Message.Component>
      <Message.Component open={customIcon} onOpenChange={setCustomIcon} icon={<MIconHeart />}>
        This is a notification
      </Message.Component>
      <Message.Component open={centered} onOpenChange={setCentered} duration={0} position="center" closable>
        Centered message
      </Message.Component>
      <Message.Component open={closable} onOpenChange={setClosable} duration={0} status="info" closable>
        This is a notification
      </Message.Component>
    </div>
  </>;
}
