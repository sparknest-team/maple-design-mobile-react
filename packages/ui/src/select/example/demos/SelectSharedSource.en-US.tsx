import { useState, useEffect } from "react";
async function loadPeople() {
  await new Promise((resolve) => setTimeout(resolve, 200));
  return [
    { value: "mengshuai", label: "Shuai Meng" },
    { value: "wujiaming", label: "Jiaming Wu" },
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
        aria-label="Select a person"
      />
      {error && <p role="alert">Could not load. Try again.</p>}
      <MpButton onClick={reload}>Reload</MpButton>
    </MpSpace>
  );
}
