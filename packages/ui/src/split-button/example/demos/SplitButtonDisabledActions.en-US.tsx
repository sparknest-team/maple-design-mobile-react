import Message from "@maple-design/ui-react/message";

export default function SplitButtonDisabledActions() {
  const publish = () => Message.info("Published");
  const handleSelect = (_value: unknown, option: { label?: unknown }) => Message.info(String(option.label));
  const menu = (
    <>
      <MpMenuOption label="Save draft" value="draft" />
      <MpMenuOption label="Save and publish" value="publish" />
      <MpMenuOption label="Unavailable" value="restricted" disabled />
    </>
  );

  return (
    <MpSpace wrap>
      <MpSplitButton
        disabled
        buttonProps={{ disabled: false }}
        triggerButtonProps={{ disabled: false }}
        onClick={publish}
        onSelect={handleSelect}
        content={menu}
      >
        All disabled
      </MpSplitButton>
      <MpSplitButton buttonProps={{ disabled: true }} onClick={publish} onSelect={handleSelect} content={menu}>
        Main disabled
      </MpSplitButton>
      <MpSplitButton triggerButtonProps={{ disabled: true }} onClick={publish} onSelect={handleSelect} content={menu}>
        Menu disabled
      </MpSplitButton>
    </MpSpace>
  );
}
