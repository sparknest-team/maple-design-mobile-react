export default function CodeStates() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 420 }}>
      <MpVerificationCode defaultValue="123456" readOnly aria-label="Readonly verification code" />
      <MpVerificationCode defaultValue="123456" disabled aria-label="Disabled verification code" />
      <MpVerificationCode defaultValue="12" status="danger" aria-label="Error verification code" />
    </div>
  );
}
