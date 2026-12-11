export default function CustomText() {
  return <MpSpace wrap>
    <MpSwitch aria-label="Text props" checkedText="ON" uncheckedText="OFF" />
    <MpSwitch aria-label="Text slots" variant="round" checkedText="ON" uncheckedText="OFF" />
  </MpSpace>;
}
