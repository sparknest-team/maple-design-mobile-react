import { useId, useState } from "react";

export default function OrderReference() {
  const id = useId();
  const [text, setText] = useState("Order 104");
  const [focused, setFocused] = useState(false);
  const invalid = text.trim().length < 4;
  return <div>
    <MpFieldDecorator id={id} placeholder="Order reference"
      hint clearable value={text} focused={focused} status={invalid ? "danger" : undefined}
      onClear={() => setText("")}>
      <input id={id} value={text} aria-describedby={id + "-help"} aria-invalid={invalid}
        onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
        onChange={event => setText(event.target.value)} />
    </MpFieldDecorator>
    <p id={id + "-help"}>{invalid ? "Reference is too short. Enter at least 4 characters." : "This reference appears in the shipment record."}</p>
  </div>;
}
