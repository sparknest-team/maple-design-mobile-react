import { useState } from "react";
const formatter = (value: string) => "$" + value;
const parser = (value: string) => value.replace(/^\$/, "");
export default function NumberBoundaries() {
  const [tiny, setTiny] = useState<number | null | undefined>(0);
  const [negative, setNegative] = useState<number | null | undefined>();
  const [bounded, setBounded] = useState<number | null | undefined>(0.1);
  const [amount, setAmount] = useState<number | null | undefined>(12);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <label style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <span>科学计数法步长：1e-7</span>
        <MpInputNumber
          value={tiny}
          onValueChange={setTiny}
          step={1e-7}
          precision={0}
        />
        <output style={{ fontVariantNumeric: "tabular-nums" }}>{tiny}</output>
      </label>
      <label style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <span>空值开始，最大值为 -1</span>
        <MpInputNumber
          value={negative}
          onValueChange={setNegative}
          max={-1}
          clearable
        />
        <output style={{ fontVariantNumeric: "tabular-nums" }}>
          {negative ?? "空值"}
        </output>
      </label>
      <label style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <span>边界优先：最大值 0.15，精度 1</span>
        <MpInputNumber
          value={bounded}
          onValueChange={setBounded}
          min={0}
          max={0.15}
          step={0.1}
          precision={1}
        />
        <output style={{ fontVariantNumeric: "tabular-nums" }}>
          {bounded}
        </output>
      </label>
      <label style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <span>格式化展示与业务数字分离</span>
        <MpInputNumber
          value={amount}
          onValueChange={setAmount}
          formatter={formatter}
          parser={parser}
          modelEvent="input"
        />
        <output style={{ fontVariantNumeric: "tabular-nums" }}>{amount}</output>
      </label>
    </div>
  );
}
