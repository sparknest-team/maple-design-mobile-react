const options = [
  { label: "吃饭", value: 1 },
  { label: "睡觉", value: 2 },
  { label: "打游戏", value: 3, disabled: true },
];

const customOptions = options.map(({ label: name, value: id, disabled }) => ({
  name,
  id,
  disabled,
}));

export default function SelectPickerPopup() {
  return (
    <MpSpace direction="column" size={["3vmin", 0]}>
      <MpSelect
        editMode="popup"
        placeholder="请选择一个选项"
        aria-label="请选择一个选项"
        options={options}
      />
      <MpSelect
        editMode="popup"
        placeholder="自定义字段"
        aria-label="自定义字段"
        options={customOptions}
        fieldNames={{ label: "name", value: "id" }}
      />
      <MpSelect
        editMode="popup"
        placeholder="Picker 多选"
        aria-label="Picker 多选"
        clearable
        options={options}
        multiple
        showTags
      />
    </MpSpace>
  );
}
