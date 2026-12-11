import { useState, useEffect } from "react";
async function loadPeople() {
  await new Promise((resolve) => setTimeout(resolve, 200));
  return [
    { value: "mengshuai", label: "孟帅" },
    { value: "wujiaming", label: "吴甲明" },
  ];
}
export default function SelectSharedSource() {
  const [value, setValue] = useState<string | undefined>("mengshuai");
  const [options, setOptions] = useState<{ value: string; label: string }[]>(
    [],
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [revision, setRevision] = useState(0);
  useEffect(() => {
    let current = true;
    loadPeople()
      .then(
        (data) => {
          if (current) setOptions(data);
        },
        () => {
          if (current) setError(true);
        },
      )
      .finally(() => {
        if (current) setLoading(false);
      });
    return () => {
      current = false;
    };
  }, [revision]);
  function reload() {
    setLoading(true);
    setError(false);
    setRevision((current) => current + 1);
  }
  return (
    <MpSpace direction="column">
      <MpSelect
        value={value}
        onValueChange={(next) => setValue(typeof next === "string" ? next : undefined)}
        options={options}
        loading={loading}
        filterable
        aria-label="选择人员"
      />
      {error && <p role="alert">加载失败，请重试。</p>}
      <MpButton onClick={reload}>重新加载</MpButton>
    </MpSpace>
  );
}
