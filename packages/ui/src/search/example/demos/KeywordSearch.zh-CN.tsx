import { useState } from "react";

export default function KeywordSearch() {
  const [value, setValue] = useState<string | null>("");
  const [submitted, setSubmitted] = useState("");
  return (
    <>
      <MpSearch
        value={value}
        onValueChange={setValue}
        label="地址"
        placeholder="搜索"
        onSearch={(result) => setSubmitted(result.modelValue ?? "")}
      />
      <p role="status">搜索结果：{submitted || "尚未搜索"}</p>
    </>
  );
}
