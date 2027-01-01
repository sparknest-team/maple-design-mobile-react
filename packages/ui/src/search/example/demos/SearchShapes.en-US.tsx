import { useState } from "react";

export default function SearchShapes() {
  const [squareValue, setSquareValue] = useState<string | null>("");
  return (
    <MpSearch
      value={squareValue}
      onChange={setSquareValue}
      placeholder="Search"
      shape="rounded"
      aria-label="Search"
    />
  );
}
