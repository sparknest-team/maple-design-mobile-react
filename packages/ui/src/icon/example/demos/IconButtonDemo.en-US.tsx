import { useState } from "react";
import Message from "@maple-design/ui-react/message";
import "@maple-design/ui-react/message/style";

export default function IconButtonDemo() {
  const [count, setCount] = useState(0);

  return (
    <MpSpace align="center" size={12}>
      <MpButton
        variant="text"
        shape="circle"
        aria-label="Confirm action"
        icon={<MIconCheckCircle />}
        onClick={() => {
          setCount(value => value + 1);
          Message.success("Click received");
        }}
      />
      <output aria-live="polite">Confirmations {count}</output>
    </MpSpace>
  );
}
