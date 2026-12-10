const options = ["Eat", "Sleep"];
export default function SelectClearIcons() {
  return (
    <MpSpace direction="column" size={16}>
      <MpSelect
        variant="outline"
        placeholder="Clearable"
        aria-label="Clearable"
        options={options}
        clearable
      />
      <MpSelect
        variant="outline"
        placeholder="Customize the clear icon with a slot"
        aria-label="Customize the clear icon with a slot"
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
