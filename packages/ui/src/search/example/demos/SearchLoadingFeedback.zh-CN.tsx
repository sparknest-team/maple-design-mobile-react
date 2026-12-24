import { useState } from "react";

export default function SearchLoadingFeedback() {
  const [disabledValue, setDisabledValue] = useState<string | null>("Disabled");
  return (
    <MpSearch
      value={disabledValue}
      onValueChange={setDisabledValue}
      placeholder="搜索"
      disabled
      aria-label="搜索"
    />
  );
}
