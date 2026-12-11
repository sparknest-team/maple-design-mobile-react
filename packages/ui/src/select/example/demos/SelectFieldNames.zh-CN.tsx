const options = [
  { name: "吃饭", id: 1 },
  { name: "睡觉", id: 2 },
  { name: "打游戏", id: 3, disabled: true },
];

export default function SelectFieldNames() {
  return (
    <MpSpace direction="column" size={16}>
      <MpSelect variant="outline" aria-label="自定义字段" placeholder="自定义字段" options={options} clearable fieldNames={{ label: "name", value: "id" }} />
    </MpSpace>
  );
}
