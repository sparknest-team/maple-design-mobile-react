const options = [
  { label: "吃饭", value: 1 },
  { label: "睡觉", value: 2 },
  { label: "打游戏", value: 3, disabled: true },
];

export default function SelectListPopup() {
  return (
    <>
      <MpSpace direction="column" size={["3vmin", 0]}>
        <MpSelect
          editMode="popup"
          placeholder="请选择一个选项"
          aria-label="请选择一个选项"
          options={options}
        />
        <MpSelect
          editMode="popup"
          placeholder="List 多选"
          aria-label="List 多选"
          clearable
          options={options}
          multiple
          showTags
        />
      </MpSpace>
      <div style={{ height: 200 }} aria-hidden="true" />
    </>
  );
}
