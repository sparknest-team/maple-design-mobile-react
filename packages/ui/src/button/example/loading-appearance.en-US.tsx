export default function ButtonLoadingAppearance() {
  return (
    <MpSpace wrap>
      <MpButton loading loadingColor="#e05279">
        Custom color
      </MpButton>
      <MpButton loading loadingSize={16}>
        Custom size
      </MpButton>
    </MpSpace>
  );
}
