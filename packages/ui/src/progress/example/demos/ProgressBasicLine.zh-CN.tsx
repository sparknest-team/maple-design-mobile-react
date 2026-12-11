import { useEffect, useState } from "react";

export default function ProgressBasicLine() {
  const [value, setValue] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(
      () => setValue((current) => (current >= 100 ? 0 : current + 20)),
      1000,
    );
    return () => window.clearInterval(timer);
  }, []);
  return (
    <MpSpace direction="column" size={["3vh", "3vh"]}>
      <MpProgress percent={20} />
      <MpProgress percent={value} track={false} showText />
      <MpProgress percent={100} showText>
        success
      </MpProgress>
    </MpSpace>
  );
}
