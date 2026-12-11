export default function ButtonCustomColor() {
  return (
    <MpSpace wrap size="12px">
      <MpButton color="#6750a4" textColor="white">
        自定义填充
      </MpButton>
      <MpButton
        color="linear-gradient(to bottom right, #6750a4, #d0bcff)"
        textColor="white"
      >
        渐变
      </MpButton>
      <MpButton color="#6750a4" variant="text">
        自定义文本
      </MpButton>
      <MpButton color="#6750a4" variant="outline">
        自定义描边
      </MpButton>
      <MpButton color="#6750a4" variant="tonal">
        自定义浅底
      </MpButton>
    </MpSpace>
  );
}
