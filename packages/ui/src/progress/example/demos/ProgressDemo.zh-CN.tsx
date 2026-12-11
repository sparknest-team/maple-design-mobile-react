import { useEffect, useState } from "react";

export default function ProgressDemo() {
  const [value, setValue] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(
      () => setValue((current) => (current >= 100 ? 0 : current + 20)),
      1000,
    );
    return () => window.clearInterval(timer);
  }, []);
  return (
    <MpSpace wrap size={["8vmin", "8vmin"]}>
      <MpProgress
        mode="circle"
        size="18vmin"
        percent={100}
        color={{ "0%": "#3fecff", "100%": "#6149f6" }}
      />
      <MpProgress mode="circle" percent={75} size="18vmin" track={false} />
      <MpProgress
        mode="circle"
        showText
        percent={value}
        strokeWidth={5}
        size="18vmin"
      />
      <MpProgress
        mode="circle"
        status="success"
        showText
        percent={100}
        strokeWidth={5}
        size="18vmin"
      >
        success
      </MpProgress>
    </MpSpace>
  );
}
