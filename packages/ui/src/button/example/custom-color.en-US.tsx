export default function ButtonCustomColor() {
  return (
    <MpSpace wrap size="12px">
      <MpButton color="#6750a4" textColor="white">
        Custom filled
      </MpButton>
      <MpButton
        color="linear-gradient(to bottom right, #6750a4, #d0bcff)"
        textColor="white"
      >
        Gradient
      </MpButton>
      <MpButton color="#6750a4" variant="text">
        Custom text
      </MpButton>
      <MpButton color="#6750a4" variant="outline">
        Custom outline
      </MpButton>
      <MpButton color="#6750a4" variant="tonal">
        Custom tonal
      </MpButton>
    </MpSpace>
  );
}
