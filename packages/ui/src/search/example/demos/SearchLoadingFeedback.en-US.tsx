import { useState } from "react";

export default function SearchLoadingFeedback() {
  const [disabledValue, setDisabledValue] = useState<string | null>("Disabled");
  return (
    <MpSearch
      value={disabledValue}
      onValueChange={setDisabledValue}
      placeholder="Search"
      disabled
      aria-label="Search"
    />
  );
}
