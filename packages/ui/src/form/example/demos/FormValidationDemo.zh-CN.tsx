import { useId, useState } from "react";

export default function TrackingNumber() {
  const id = useId();
  const [number, setNumber] = useState("");
  const { errorMessage, validateWithTrigger, resetValidation } = MpForm.useValidation();
  const rule = (value: string) => /^[A-Z]{2}[0-9]{4}$/.test(value) || "请输入两位大写字母和四位数字。";
  return <section>
    <label htmlFor={id}>运单号</label>
    <input id={id} value={number} aria-invalid={Boolean(errorMessage)}
      aria-describedby={errorMessage ? id + "-error" : undefined}
      onChange={event => setNumber(event.target.value)}
      onBlur={() => void validateWithTrigger(["blur"], "blur", rule, number)} />
    <MpButton size="sm" onClick={resetValidation}>清除校验结果</MpButton>
    <p role="status" id={id + "-error"}>{errorMessage}</p>
  </section>;
}
