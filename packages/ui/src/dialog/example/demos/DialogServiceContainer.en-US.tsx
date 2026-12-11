import { useEffect, useRef, useState } from "react";
import type { DialogReturn } from "@maple-design/ui-react/dialog";

type Target = "A" | "B";
const targetStyle = { minHeight: 64, border: "1px dashed currentColor", padding: 12 };

function Draft({ move }: { move: (next: Target) => void }) {
  const [text, setText] = useState("Draft");
  const [target, setTarget] = useState<Target>("A");
  function relocate(next: Target) {
    setTarget(next);
    move(next);
  }
  return (
    <div>
      <p>Current target: {target}</p>
      <MpInput editMode="direct" aria-label="Service draft" value={text} onValueChange={value => setText(value ?? "")} />
      <p>Moving the same dialog preserves its draft.</p>
      <MpButton onClick={() => relocate("A")}>Move to A</MpButton>
      <MpButton onClick={() => relocate("B")}>Move to B</MpButton>
    </div>
  );
}

export default function DialogServiceContainer() {
  const first = useRef<HTMLDivElement>(null);
  const second = useRef<HTMLDivElement>(null);
  const active = useRef<DialogReturn | null>(null);
  const [result, setResult] = useState("Not opened");

  useEffect(() => () => {
    const handle = active.current;
    active.current = null;
    handle?.close();
  }, []);

  function open() {
    if (!first.current) return;
    active.current?.close();
    const dialog: ReturnType<typeof MpDialog.open> = MpDialog.open({
      popupContainer: first.current, title: "Service target",
      content: <Draft move={next => {
        const target = next === "A" ? first.current : second.current;
        if (target) dialog.update({ popupContainer: target });
      }} />,
    });
    active.current = dialog;
    setResult("Opened");
    void dialog.then(action => {
      if (active.current === dialog) {
        active.current = null;
        setResult(String(action));
      }
    });
  }
  return (
    <MpSpace direction="column" size={16}>
      <MpButton onClick={open}>Open in A</MpButton>
      <div ref={first} data-service-target="A" style={targetStyle}>Target A</div>
      <div ref={second} data-service-target="B" style={targetStyle}>Target B</div>
      <p role="status">{result}</p>
    </MpSpace>
  );
}
