import { useState, useRef, useEffect } from "react";

export default function RemoteSuggestions() {
  const [value, setValue] = useState<string | null>("");
  const [options, setOptions] = useState<string[]>([]);
  const requestId = useRef(0);
  useEffect(
    () => () => {
      requestId.current++;
    },
    [],
  );
  async function handleSearch(keyword: string) {
    const id = ++requestId.current;
    const next = await Promise.resolve(
      keyword
        ? Array.from({ length: 4 }, (_, i) => keyword + "-" + (i + 1))
        : [],
    );
    if (id === requestId.current) setOptions(next);
  }
  return (
    <MpAutoComplete
      value={value}
      onValueChange={setValue}
      options={options}
      filterOption={false}
      placeholder="Type to request suggestions"
      style={{ width: "100%", maxWidth: "320px" }}
      onSearch={handleSearch}
      aria-label="Type to request suggestions"
    />
  );
}
