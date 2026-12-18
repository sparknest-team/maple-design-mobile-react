import { useId } from "react";

export default function CodeStates() {
  const help = useId();
  return <div style={{display:"grid", gap:8}}>
    <MpVerificationCode aria-label="只读验证码" length={4} value="1234" readOnly align="start" />
    <MpVerificationCode aria-label="禁用验证码" length={4} value="1234" disabled align="start" />
    <MpVerificationCode aria-label="错误验证码" aria-describedby={help}
      length={4} defaultValue="1234" status="danger" align="start" />
    <p id={help}>这组验证码已过期。</p>
  </div>;
}
