import { useEffect, useState } from "react";
const values = [1111, 8888, 1010, 9090];
export default function StatisticTabular() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(
      () => setIndex((i) => (i + 1) % values.length),
      800,
    );
    return () => window.clearInterval(timer);
  }, []);
  const count = values[index];
  return (
    <>
      <p
        style={{
          margin: "0 0 12px",
          color: "var(--mp-sys-color-content-tertiary)",
          fontSize: "var(--mp-font-size-sm)",
          lineHeight: 1.5,
        }}
      >
        The number stays at four digits. Watch the line on its right.
      </p>
      <MpSpace direction="column" size="lg">
        <MpStatistic
          title="Proportional digits (the marker moves)"
          value={count}
          suffix="|"
          valueStyle={{ fontVariantNumeric: "proportional-nums" }}
        />
        <MpStatistic
          title="Tabular digits (the marker stays still)"
          value={count}
          suffix="|"
          tabularNums
        />
      </MpSpace>
    </>
  );
}
