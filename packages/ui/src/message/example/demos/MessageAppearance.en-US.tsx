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
      id, content: "Message preview", variant, status, overlay,
      overlayStyle: { backgroundColor: `rgba(0, 0, 0, ${opacity ?? 0.6})` },
      closable: true, closeButtonAriaLabel: "Dismiss message", resetOnUpdate: true,
    };
    handle.current = loading ? Message.loading({ ...options, duration: (seconds ?? 0) * 1000 }) : Message(options);
  }

  return <MpSpace direction="column">
    <MpRadioGroup aria-label="Message variant" value={variant} options={messageVariants.map(value => ({ label: value, value }))}
      onChange={next => setVariant(next as MessageVariant)} />
    <MpRadioGroup aria-label="Message status" value={status} options={messageStatuses.map(value => ({ label: value, value }))}
      onChange={next => setStatus(next as MessageStatus)} />
    <MpCheckbox checked={loading} onChange={next => setLoading(next === true)}>Show loading icon</MpCheckbox>
    {loading && <MpFormItem label="Loading duration (seconds, 0 keeps the message open)">
      <MpInputNumber aria-label="Loading duration (seconds, 0 keeps the message open)" min={0} step={0.5} value={seconds} onChange={setSeconds} />
    </MpFormItem>}
    <MpCheckbox checked={overlay} onChange={next => setOverlay(next === true)}>Show overlay</MpCheckbox>
    {overlay && <MpFormItem label="Overlay opacity">
      <MpInputNumber aria-label="Overlay opacity" min={0} max={1} step={0.1} value={opacity} onChange={setOpacity} />
    </MpFormItem>}
    <MpButton onClick={showMessage}>Show message</MpButton>
  </MpSpace>;
}
