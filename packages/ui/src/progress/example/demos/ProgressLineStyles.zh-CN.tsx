export default function ProgressLineStyles() {
  return (
    <MpSpace direction="column" size={["3vh", "3vh"]}>
      <MpProgress
        percent={40}
        color="linear-gradient(131.53deg, #3fecff 0%, #6149f6 100%)"
      />
      <MpProgress status="info" percent={40} />
      <MpProgress status="success" percent={60} />
      <MpProgress
        percent={80}
        strokeWidth={8}
        color="#ff9f00"
        trackColor="#f5cb90"
      />
    </MpSpace>
  );
}
