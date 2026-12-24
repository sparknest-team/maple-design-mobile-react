import { useState } from "react";

export default function KeywordSearch() {
  const [value, setValue] = useState<string | null>("");
  const [submitted, setSubmitted] = useState("");
  return (
    <>
      <MpSearch
        value={value}
        onValueChange={setValue}
        label="Address"
        placeholder="Search"
        onSearch={(result) => setSubmitted(result.modelValue ?? "")}
      />
      <p role="status">Search result: {submitted || "No search yet"}</p>
    </>
  );
}
