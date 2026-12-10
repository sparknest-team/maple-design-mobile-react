const options = ["吃饭", "睡觉"];
export default function SelectClearIcons() {
  return (
    <MpSpace direction="column" size={16}>
      <MpSelect
        variant="outline"
        placeholder="可清除"
        aria-label="可清除"
        options={options}
        clearable
      />
      <MpSelect
        variant="outline"
        placeholder="使用插槽自定义清除图标"
        aria-label="使用插槽自定义清除图标"
        options={options}
        clearable
        renderClearIcon={({ buttonProps }) => (
          <button {...buttonProps}>
            <MIconGithub aria-hidden="true" />
          </button>
        )}
      />
    </MpSpace>
  );
}
