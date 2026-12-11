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
      <MpButton status="primary" block onClick={() => setBasic(open => !open)}>基本使用</MpButton>
      <MpButton status="primary" block onClick={() => setAction(open => !open)}>操作区</MpButton>
      <MpButton status="primary" block onClick={() => setBottom(open => !open)}>底部显示</MpButton>
      <MpButton status="primary" block onClick={() => setTimed(open => !open)}>显示时长</MpButton>
      <MpButton status="primary" block onClick={() => setCustomIcon(open => !open)}>自定义图标</MpButton>
      <MpButton status="primary" block onClick={() => setCentered(open => !open)}>居中显示</MpButton>
      <MpButton status="primary" block onClick={() => setClosable(open => !open)}>可关闭</MpButton>
    </MpSpace>
    <div className="message-demo">
      <Message.Component open={basic} onOpenChange={setBasic}>
        这是一条消息提示
      </Message.Component>
      <Message.Component open={bottom} onOpenChange={setBottom} position="bottom"
        action={<MpButton status="primary" elevation={false} size="sm" onClick={() => setBottom(false)}>关闭</MpButton>}>
        这是一条消息提示
      </Message.Component>
      <Message.Component open={action} onOpenChange={setAction} duration={0}
        action={<MpButton status="primary" elevation={false} size="sm" onClick={() => setAction(false)}>关闭</MpButton>}>
        这是一条消息提示
      </Message.Component>
      <Message.Component open={timed} onOpenChange={setTimed} duration={1000}>
        这条提示会在一秒后关闭
      </Message.Component>
      <Message.Component open={customIcon} onOpenChange={setCustomIcon} icon={<MIconHeart />}>
        这是一条消息提示
      </Message.Component>
      <Message.Component open={centered} onOpenChange={setCentered} duration={0} position="center" closable>
        居中提示
      </Message.Component>
      <Message.Component open={closable} onOpenChange={setClosable} duration={0} status="info" closable>
        这是一条消息提示
      </Message.Component>
    </div>
  </>;
}
