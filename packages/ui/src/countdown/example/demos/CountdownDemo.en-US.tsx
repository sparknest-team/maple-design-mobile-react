import { useRef } from "react";
import type { CountdownInstance } from "@maple-design/ui-react/countdown";
import Message from "@maple-design/ui-react/message";
import "@maple-design/ui-react/message/style";

export default function CountdownDemo() {
  const timer = useRef<CountdownInstance>(null);
  return (
    <>
      <MpCountdown ref={timer} time={5000} autoStart={false} format="ss.SSS"
        onEnd={() => Message.info("end!")} />
      <MpRow justify="space-between" align="center" style={{ marginTop: 10 }}>
        <MpButton status="primary" onClick={() => timer.current?.start()}>Start</MpButton>
        <MpButton onClick={() => timer.current?.pause()}>Pause</MpButton>
        <MpButton onClick={() => timer.current?.reset()}>Reset</MpButton>
      </MpRow>
    </>
  );
}
