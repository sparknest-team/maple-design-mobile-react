export default function CustomText() {
  return <MpSpace wrap>
    <MpSwitch aria-label="文字属性" checkedText="ON" uncheckedText="OFF" />
    <MpSwitch aria-label="自定义文字" shape="rounded" checkedText="ON" uncheckedText="OFF" />
  </MpSpace>;
}
