import { useState } from "react";
const options = ["Cedar", "Maple"];
const variants = ["filled", "outline", "standard"] as const;

export default function FieldDecoration() {
  const [value, setValue] = useState<string | null>("");
  return (
    <MpSpace direction="column" size="md">
      {variants.map((variant) => (
        <MpAutoComplete
          key={variant}
          value={value}
          onValueChange={setValue}
          options={options}
          variant={variant}
          placeholder={variant}
          clearable
          aria-label={variant}
        />
      ))}
      <MpAutoComplete
        value={value}
        onValueChange={setValue}
        options={options}
        placeholder="Custom colors"
        focusColor="#6750a4"
        textColor="#386a20"
        enterKeyHint="search"
        aria-label="Custom colors"
        prefix={"@"}
        suffix={".com"}
      />
    </MpSpace>
  );
}
