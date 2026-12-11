import Message from "@maple-design/ui-react/message";

const variants = ["default", "outline", "tonal", "text"] as const;

export default function SplitButtonVariants() {
  return (
    <MpSpace wrap>
      {variants.map(variant => (
        <MpSplitButton
          key={variant}
          variant={variant}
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
          {variant}
        </MpSplitButton>
      ))}
    </MpSpace>
  );
}
