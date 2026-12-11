export default function TagCustomColors() {
  return (
    <MpSpace wrap size={["2.666vmin", "2.666vmin"]}>
      <MpTag color="#66bb6a" textColor="#fff">
        Custom colors
      </MpTag>
      <MpTag variant="outline" color="#6750A4">
        Custom outline
      </MpTag>
      <MpTag
        color="linear-gradient(to right bottom, #6750A4, #D0BCFF)"
        textColor="#fff"
      >
        Custom colors
      </MpTag>
    </MpSpace>
  );
}
