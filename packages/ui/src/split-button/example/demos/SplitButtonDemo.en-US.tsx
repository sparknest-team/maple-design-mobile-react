import Message from "@maple-design/ui-react/message";

export default function SplitButtonDemo() {
  return (
    <MpSplitButton
      placement="bottom-end"
      onClick={() => Message.info("Published")}
      onSelect={(_value, option) => Message.info(String(option.label))}
      content={
        <>
          <MpMenuOption label="Save draft" value="draft" />
          <MpMenuOption label="Save and publish" value="publish" />
          <MpMenuOption label="Unavailable" value="restricted" disabled />
        </>
      }
    >
      Publish
    </MpSplitButton>
  );
}
