export default function ButtonLoadingAppearance() {
  return (
    <MpSpace wrap>
      <MpButton loading loadingColor="#e05279">
        自定义颜色
      </MpButton>
      <MpButton loading loadingSize={16}>
        自定义尺寸
      </MpButton>
    </MpSpace>
  );
}
