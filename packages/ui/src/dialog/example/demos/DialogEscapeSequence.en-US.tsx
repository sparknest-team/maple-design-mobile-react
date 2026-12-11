import { useId, useState } from "react";

export default function DialogEscapeSequence() {
  const dialogId = useId();
  const [opening, setOpening] = useState(0);
  const [handled, setHandled] = useState(0);
  const [unhandled, setUnhandled] = useState(0);

  function run(panel: HTMLElement) {
    const dispatchEscape = () => panel.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }),
    );
    const firstAvailable = dispatchEscape();
    const secondAvailable = dispatchEscape();
    setUnhandled(Number(firstAvailable) + Number(secondAvailable));
  }

  return (
    <section>
      <button type="button" onClick={() => {
        setHandled(0);
        setUnhandled(0);
        setOpening(value => value + 1);
      }}>Open address review</button>
      <p><output aria-label="Escape result">Handled: {handled}; available: {unhandled}</output></p>
      {opening > 0 && <MpDialog key={opening} id={dialogId} title="Address review" defaultOpen
        footer={false} closable={false} onKeyEscape={() => setHandled(value => value + 1)}>
        <button type="button" onClick={event => {
          const panel = event.currentTarget.ownerDocument.getElementById(dialogId);
          if (panel) run(panel);
        }}>Send two Escape events</button>
      </MpDialog>}
    </section>
  );
}
