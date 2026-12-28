export default function HoverStyleBinding() {
  return (
    <MpHover value={{ color: "var(--mp-color-white)", background: "var(--mp-sys-color-action-primary)" }}>
      {ref => (
        <MpPaper
          ref={ref}
          elevation={2}
          width={100}
          height={100}
          ripple
          style={{ display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}
        >
          HOVER
        </MpPaper>
      )}
    </MpHover>
  );
}
