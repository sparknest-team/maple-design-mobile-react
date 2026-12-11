export default function DemoNativeAttributes() {
  return (
    <>
      <MpInput
        enterKeyHint="next"
        aria-label="请输入邮箱"
        name="email"
        autoComplete="off"
        autoCapitalize="none"
        placeholder="请输入邮箱"
        type="email"
      />
      <div style={{ height: 40 }} />
    </>
  );
}
