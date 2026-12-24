export default function InputTagMaxVisible() {
  return (
    <MpInputTag
      aria-label="Maximum three visible tags"
      defaultValue={["one", "two", "three", "four"]}
      placeholder="Please Enter"
      maxTagCount={3}
      clearable
    />
  );
}
