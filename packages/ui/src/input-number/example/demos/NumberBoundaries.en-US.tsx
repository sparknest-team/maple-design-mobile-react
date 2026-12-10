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
        <span>Scientific step: 1e-7</span>
        <MpInputNumber
          value={tiny}
          onValueChange={setTiny}
          step={1e-7}
          precision={0}
        />
        <output style={{ fontVariantNumeric: "tabular-nums" }}>{tiny}</output>
      </label>
      <label style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <span>Start empty, maximum -1</span>
        <MpInputNumber
          value={negative}
          onValueChange={setNegative}
          max={-1}
          clearable
        />
        <output style={{ fontVariantNumeric: "tabular-nums" }}>
          {negative ?? "Empty"}
        </output>
      </label>
      <label style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <span>Boundary first: maximum 0.15, precision 1</span>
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
        <span>Formatted display, numeric value</span>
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
