const options = [
  { label: "吃饭", value: 1 },
  { label: "睡觉", value: 2 },
  { label: "打游戏", value: 3, disabled: true },
];

export default function SelectOptionData() {
  return (
    <MpSpace direction="column" size={16}>
      <MpSelect variant="outline" aria-label="选项式 API" placeholder="选项式 API" options={options} clearable />
      <MpSelect variant="outline" aria-label="选项式 API（多选）" placeholder="选项式 API（多选）" options={options} clearable multiple />
    </MpSpace>
  );
}
