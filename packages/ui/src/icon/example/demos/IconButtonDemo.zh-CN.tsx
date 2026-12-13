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
        aria-label="确认操作"
        icon={<MIconCheckCircle />}
        onClick={() => {
          setCount(value => value + 1);
          Message.success("点击成功");
        }}
      />
      <output aria-live="polite">确认次数 {count}</output>
    </MpSpace>
  );
}
