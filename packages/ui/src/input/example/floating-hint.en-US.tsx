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
        Hint enabled: the label floats on focus
      </div>
      <MpSpace direction="column" size={[12, 0]}>
        <MpInput hint variant="filled" placeholder="Username" />
        <MpInput hint variant="outline" placeholder="Username" />
        <MpInput hint variant="standard" placeholder="Username" />
      </MpSpace>
      <div
        style={{
          color: "var(--mp-field-blur-color)",
          fontSize: 12,
          margin: "16px 0 8px",
        }}
      >
        Hint disabled: the text remains a placeholder
      </div>
      <MpSpace direction="column" size={[12, 0]}>
        <MpInput variant="filled" hint={false} placeholder="Username" />
        <MpInput variant="outline" hint={false} placeholder="Username" />
        <MpInput variant="standard" hint={false} placeholder="Username" />
      </MpSpace>
    </>
  );
}
