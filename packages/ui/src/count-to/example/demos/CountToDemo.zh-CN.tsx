import { useRef } from "react";
import type { CountToInstance } from "@maple-design/ui-react/count-to";

export default function CountToDemo() {
  const counter = useRef<CountToInstance>(null);
  return (
    <>
      <MpCountTo ref={counter} to={123456} autoStart={false} />
      <MpRow justify="space-between" align="center" style={{ marginTop: 10 }}>
        <MpButton status="primary" onClick={() => counter.current?.start()}>开始</MpButton>
        <MpButton onClick={() => counter.current?.pause()}>暂停</MpButton>
        <MpButton onClick={() => counter.current?.reset()}>重置</MpButton>
      </MpRow>
    </>
  );
}
