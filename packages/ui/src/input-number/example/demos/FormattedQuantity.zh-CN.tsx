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
      prepend={<> 预算 </>}
      prefix={<> ¥ </>}
      suffix={<> 元 </>}
      append={<> 含税 </>}
      plus={<> ＋ </>}
      minus={<> － </>}
      renderClearIcon={({ buttonProps }) => (
        <button {...buttonProps} aria-label="清空金额">
          ×
        </button>
      )}
    />
  );
}
