import { useId } from "react";

export default function CodeStates() {
  const help = useId();
  return <div style={{display:"grid", gap:8}}>
    <MpVerificationCode aria-label="Read-only code" length={4} value="1234" readOnly align="start" />
    <MpVerificationCode aria-label="Disabled code" length={4} value="1234" disabled align="start" />
    <MpVerificationCode aria-label="Code with error" aria-describedby={help}
      length={4} defaultValue="1234" status="danger" align="start" />
    <p id={help}>This verification code has expired.</p>
  </div>;
}
