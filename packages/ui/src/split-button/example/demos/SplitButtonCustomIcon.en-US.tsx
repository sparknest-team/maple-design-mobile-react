import Message from "@maple-design/ui-react/message";

export default function SplitButtonCustomIcon() {
  return (
    <MpSplitButton
      onClick={() => Message.info("Published")}
      onSelect={(_value, option) => Message.info(String(option.label))}
      icon={open => (
        <MIconMenuDown
          style={{
            transform: open ? "rotate(180deg)" : undefined,
            transition: "transform 0.2s",
          }}
        />
      )}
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
