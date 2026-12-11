import { useState } from "react";

export default function OrderNote() {
  const [note, setNote] = useState("");
  return (
    <section>
      <MpInput
        aria-label="订单备注"
        placeholder="输入订单备注"
        value={note}
        error={note.length > 12}
        onValueChange={value => setNote(value ?? "")}
      />
      <MpFormDetails
        errorMessage={note.length > 12 ? "请将备注控制在 12 个字符以内。" : ""}
        extraMessage={`${note.length} / 12`}
      />
    </section>
  );
}
