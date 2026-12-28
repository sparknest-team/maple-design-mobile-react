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
        数值始终保持四位，请观察右侧竖线的位置。
      </p>
      <MpSpace direction="column" size="lg">
        <MpStatistic
          title="比例数字（右侧标记会跳动）"
          value={count}
          suffix="|"
          valueStyle={{ fontVariantNumeric: "proportional-nums" }}
        />
        <MpStatistic
          title="等宽数字（右侧标记保持稳定）"
          value={count}
          suffix="|"
          tabularNums
        />
      </MpSpace>
    </>
  );
}
