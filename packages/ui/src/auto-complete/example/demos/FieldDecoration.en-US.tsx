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
        placeholder="Semantic status"
        status="primary"
        enterKeyHint="search"
        aria-label="Semantic status"
        prefix="@"
        suffix=".com"
      />
    </MpSpace>
  );
}
