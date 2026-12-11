import { useEffect, useId, useRef, useState } from "react";
import Message, { messageStatuses, messageVariants, type MessageStatus, type MessageVariant } from "@maple-design/ui-react/message";
import "@maple-design/ui-react/message/style";

export default function MessageAppearance() {
  const id = useId();
  const handle = useRef<ReturnType<typeof Message> | undefined>(undefined);
  useEffect(() => () => handle.current?.close(), []);
  const [variant, setVariant] = useState<MessageVariant>("default");
  const [status, setStatus] = useState<MessageStatus>("default");
  const [loading, setLoading] = useState(false);
  const [overlay, setOverlay] = useState(false);
  const [seconds, setSeconds] = useState<number | null | undefined>(3);
  const [opacity, setOpacity] = useState<number | null | undefined>(0.6);

  function showMessage() {
    const options = {
      id, content: "消息预览", variant, status, overlay,
      overlayStyle: { backgroundColor: `rgba(0, 0, 0, ${opacity ?? 0.6})` },
      closable: true, closeButtonAriaLabel: "关闭消息", resetOnUpdate: true,
    };
    handle.current = loading ? Message.loading({ ...options, duration: (seconds ?? 0) * 1000 }) : Message(options);
  }

  return <MpSpace direction="column">
    <MpRadioGroup aria-label="消息变体" value={variant} options={messageVariants.map(value => ({ label: value, value }))}
      onValueChange={next => setVariant(next as MessageVariant)} />
    <MpRadioGroup aria-label="消息状态" value={status} options={messageStatuses.map(value => ({ label: value, value }))}
      onValueChange={next => setStatus(next as MessageStatus)} />
    <MpCheckbox checked={loading} onValueChange={next => setLoading(next === true)}>显示加载图标</MpCheckbox>
    {loading && <MpFormItem label="加载提示时长（秒，0 表示常驻）">
      <MpInputNumber aria-label="加载提示时长（秒，0 表示常驻）" min={0} step={0.5} value={seconds} onValueChange={setSeconds} />
    </MpFormItem>}
    <MpCheckbox checked={overlay} onValueChange={next => setOverlay(next === true)}>显示遮罩</MpCheckbox>
    {overlay && <MpFormItem label="遮罩不透明度">
      <MpInputNumber aria-label="遮罩不透明度" min={0} max={1} step={0.1} value={opacity} onValueChange={setOpacity} />
    </MpFormItem>}
    <MpButton onClick={showMessage}>显示消息</MpButton>
  </MpSpace>;
}
