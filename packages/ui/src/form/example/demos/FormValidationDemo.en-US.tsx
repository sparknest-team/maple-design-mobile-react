import { useId, useState } from "react";

export default function TrackingNumber() {
  const id = useId();
  const [number, setNumber] = useState("");
  const { errorMessage, validateWithTrigger, resetValidation } = MpForm.useValidation();
  const rule = (value: string) => /^[A-Z]{2}[0-9]{4}$/.test(value) || "Enter two uppercase letters followed by four digits.";
  return <section>
    <label htmlFor={id}>Tracking number</label>
    <input id={id} value={number} aria-invalid={Boolean(errorMessage)}
      aria-describedby={errorMessage ? id + "-error" : undefined}
      onChange={event => setNumber(event.target.value)}
      onBlur={() => void validateWithTrigger(["blur"], "blur", rule, number)} />
    <button type="button" onClick={resetValidation}>Clear validation</button>
    <p role="status" id={id + "-error"}>{errorMessage}</p>
  </section>;
}
