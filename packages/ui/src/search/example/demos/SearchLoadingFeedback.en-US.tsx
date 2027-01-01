import { useState } from "react";

export default function SearchLoadingFeedback() {
  const [disabledValue, setDisabledValue] = useState<string | null>("Disabled");
  return (
    <MpSearch
      value={disabledValue}
      onChange={setDisabledValue}
      placeholder="Search"
      disabled
      aria-label="Search"
    />
  );
}
