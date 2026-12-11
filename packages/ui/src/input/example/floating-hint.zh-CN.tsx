export default function DemoFloatingHint() {
  return (
    <>
      <div
        style={{
          color: "var(--mp-field-blur-color)",
          fontSize: 12,
          margin: "16px 0 8px",
        }}
      >
        启用 hint：聚焦后提示文字上浮
      </div>
      <MpSpace direction="column" size={[12, 0]}>
        <MpInput hint variant="filled" placeholder="用户名" />
        <MpInput hint variant="outline" placeholder="用户名" />
        <MpInput hint variant="standard" placeholder="用户名" />
      </MpSpace>
      <div
        style={{
          color: "var(--mp-field-blur-color)",
          fontSize: 12,
          margin: "16px 0 8px",
        }}
      >
        关闭 hint：提示文字保持为占位符
      </div>
      <MpSpace direction="column" size={[12, 0]}>
        <MpInput variant="filled" hint={false} placeholder="用户名" />
        <MpInput variant="outline" hint={false} placeholder="用户名" />
        <MpInput variant="standard" hint={false} placeholder="用户名" />
      </MpSpace>
    </>
  );
}
