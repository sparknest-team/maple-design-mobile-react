export default function DemoNativeAttributes() {
  return (
    <>
      <MpInput
        enterKeyHint="next"
        aria-label="Enter your email"
        name="email"
        autoComplete="off"
        autoCapitalize="none"
        placeholder="Enter your email"
        type="email"
      />
      <div style={{ height: 40 }} />
    </>
  );
}
