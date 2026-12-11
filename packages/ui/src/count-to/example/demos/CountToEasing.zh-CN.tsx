import { useRef, useState } from "react";
import type { CountToInstance } from "@maple-design/ui-react/count-to";

const linear = (value: number) => value;
const easeOutCubic = (value: number) => 1 - (1 - value) ** 3;

export default function CountToEasing() {
  const counter = useRef<CountToInstance>(null);
  const [cubic, setCubic] = useState(false);
  const [applied, setApplied] = useState("linear");
  const next = cubic ? "ease-out cubic" : "linear";

  function replay() {
    setApplied(next);
    counter.current?.reset();
  }
  return (
    <MpSpace direction="column">
      <MpCountTo ref={counter} to={100} duration={1200} timingFunction={cubic ? easeOutCubic : linear} />
      <MpSpace wrap>
        <MpButton onClick={() => setCubic(value => !value)}>切换曲线</MpButton>
        <MpButton onClick={replay}>重新播放</MpButton>
      </MpSpace>
      <p role="status">下一次：{next}；当前：{applied}。</p>
      <p>切换曲线在下次播放生效；点击重新播放查看效果。</p>
    </MpSpace>
  );
}
