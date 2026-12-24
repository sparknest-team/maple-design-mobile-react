import { useState } from "react";

const formatter = (text: string) => text.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
const parser = (text: string) => text.replace(/,/g, "");

export default function FormattedQuantity() {
  const [value, setValue] = useState<number | null | undefined>(12);
  return (
    <MpInputNumber
      value={value}
      onValueChange={setValue}
      formatter={formatter}
      parser={parser}
      clearable
      mode="button"
      prepend="Budget"
      prefix="¥"
      suffix="CNY"
      append="Tax included"
      plus="＋"
      minus="－"
      renderClearIcon={({ clear }) => (
        <MpButton
          htmlType="button"
          aria-label="Clear amount"
          onMouseDown={(event) => event.preventDefault()}
          onClick={clear}
        >
          ×
        </MpButton>
      )}
    />
  );
}
