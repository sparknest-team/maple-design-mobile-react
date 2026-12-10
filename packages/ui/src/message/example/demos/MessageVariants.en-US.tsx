import Message from "@maple-design/ui-react/message";
import "@maple-design/ui-react/message/style";

const variants = ["default", "standard", "text", "outline", "tonal"] as const;

export default function MessageVariants() {
  return <MpSpace wrap>
    {variants.map(variant => (
      <MpButton key={variant} onClick={() => Message.success({ variant, content: "Changes saved" })}>{variant}</MpButton>
    ))}
  </MpSpace>;
}
