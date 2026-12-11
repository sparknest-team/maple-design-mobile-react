export default function BasicSelection() {
  return (
    <MpFormItem layout="vertical" hideLabel>
      <MpSelect
        aria-label="基础单选示例"
        clearable
        variant="standard"
        placeholder="请选择一个选项"
        options={["吃饭", "睡觉"]}
      />
    </MpFormItem>
  );
}
