export default function IconAppearance() {
  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section style={{ minWidth: 0, maxWidth: "100%" }}>
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>Icon Size</h4>
        <MpSpace wrap align="center" size={24}>
          <MpIcon size={20}><MIconCheckCircle /></MpIcon>
          <MpIcon size={28}><MIconCheckCircle /></MpIcon>
          <MpIcon size={36}><MIconCheckCircle /></MpIcon>
        </MpSpace>
      </section>
      <section style={{ minWidth: 0, maxWidth: "100%" }}>
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>Icon Color</h4>
        <MpSpace wrap align="center" size={24}>
          <MpIcon size={28} color="var(--mp-sys-color-action-primary)"><MIconCheckCircle /></MpIcon>
          <MpIcon size={28} color="var(--mp-sys-color-status-success)"><MIconCheckCircle /></MpIcon>
        </MpSpace>
      </section>
    </div>
  );
}
