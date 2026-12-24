export default function InputTagMaxVisible() {
  return (
    <MpInputTag
      aria-label="最多展示三个标签"
      defaultValue={["标签一", "标签二", "标签三", "标签四"]}
      placeholder="请输入"
      maxTagCount={3}
      clearable
    />
  );
}
