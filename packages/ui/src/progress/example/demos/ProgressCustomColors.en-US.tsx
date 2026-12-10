import { useState } from "react";

export default function ProgressCustomColors() {
  const [gradient, setGradient] = useState(false);
  const color = gradient ? { "0%": "#722ed1", "100%": "#0fc6c2" } : "#722ed1";
  return (
    <MpSpace direction="column" size="16px">
      <MpSwitch
        value={gradient}
        onValueChange={(next) => setGradient(next === true)}
        aria-label="Gradient"
      />
      <MpProgress percent={65} color={color} bufferColor="#eee5ff" />
      <MpSpace wrap size="24px">
        <MpProgress mode="circle" percent={65} rotate={90} color={color} />
        <MpProgress
          mode="circle"
          percent={65}
          track={false}
          text={({ percent }) => <>{percent} / 100</>}
        />
      </MpSpace>
    </MpSpace>
  );
}
