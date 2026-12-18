import { useId, useState } from "react";

export default function OrderReference() {
  const id = useId();
  const [text, setText] = useState("订单 104");
  const [focused, setFocused] = useState(false);
  const invalid = text.trim().length < 4;
  return <div>
    <MpFieldDecorator id={id} placeholder="订单备注"
      hint clearable value={text} focused={focused} status={invalid ? "danger" : undefined}
      onClear={() => setText("")}>
      <input id={id} value={text} aria-describedby={id + "-help"} aria-invalid={invalid}
        onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
        onChange={event => setText(event.target.value)} />
    </MpFieldDecorator>
    <p id={id + "-help"}>{invalid ? "备注过短，请至少填写 4 个字符。" : "此备注会显示在发货记录中。"}</p>
  </div>;
}
