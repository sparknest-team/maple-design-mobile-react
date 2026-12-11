import { useEffect, useRef, useState } from "react";
import type { DialogReturn } from "@maple-design/ui-react/dialog";

type Target = "A" | "B";
const targetStyle = { minHeight: 64, border: "1px dashed currentColor", padding: 12 };

function Draft({ move }: { move: (next: Target) => void }) {
  const [text, setText] = useState("草稿");
  const [target, setTarget] = useState<Target>("A");
  function relocate(next: Target) {
    setTarget(next);
    move(next);
  }
  return (
    <div>
      <p>当前挂载区域： {target}</p>
      <MpInput editMode="direct" aria-label="服务草稿" value={text} onValueChange={value => setText(value ?? "")} />
      <p>切换挂载区域后，输入草稿仍保留。</p>
      <MpButton onClick={() => relocate("A")}>移动到 A</MpButton>
      <MpButton onClick={() => relocate("B")}>移动到 B</MpButton>
    </div>
  );
}

export default function DialogServiceContainer() {
  const first = useRef<HTMLDivElement>(null);
  const second = useRef<HTMLDivElement>(null);
  const active = useRef<DialogReturn | null>(null);
  const [result, setResult] = useState("尚未打开");

  useEffect(() => () => {
    const handle = active.current;
    active.current = null;
    handle?.close();
  }, []);

  function open() {
    if (!first.current) return;
    active.current?.close();
    const dialog: ReturnType<typeof MpDialog.open> = MpDialog.open({
      popupContainer: first.current, title: "服务挂载区域",
      content: <Draft move={next => {
        const target = next === "A" ? first.current : second.current;
        if (target) dialog.update({ popupContainer: target });
      }} />,
    });
    active.current = dialog;
    setResult("已打开");
    void dialog.then(action => {
      if (active.current === dialog) {
        active.current = null;
        setResult(String(action));
      }
    });
  }
  return (
    <MpSpace direction="column" size={16}>
      <MpButton onClick={open}>打开区域 A</MpButton>
      <div ref={first} data-service-target="A" style={targetStyle}>挂载区域 A</div>
      <div ref={second} data-service-target="B" style={targetStyle}>挂载区域 B</div>
      <p role="status">{result}</p>
    </MpSpace>
  );
}
