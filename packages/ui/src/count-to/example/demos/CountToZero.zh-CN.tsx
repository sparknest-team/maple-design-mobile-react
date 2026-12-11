import { useRef, useState } from "react";
import type { CountToInstance } from "@maple-design/ui-react/count-to";

export default function CountToZero() {
  const counter = useRef<CountToInstance>(null);
  const [duration, setDuration] = useState(0);
  const [ends, setEnds] = useState(0);
  return (
    <MpSpace direction="column">
      <MpCountTo ref={counter} from={0} to={100} duration={duration} onEnd={() => setEnds(value => value + 1)} />
      <MpSpace wrap>
        <MpButton onClick={() => setDuration(value => value === 0 ? 600 : 0)}>切换时长</MpButton>
        <MpButton onClick={() => counter.current?.reset()}>重新播放</MpButton>
      </MpSpace>
      <p role="status">时长：{duration}ms；结束次数：{ends}。0 时长在下一帧完成，不占用持续动画帧。</p>
    </MpSpace>
  );
}
