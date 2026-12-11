import { useState } from "react";

export default function SwipeCellDemo() {
  const [lastEvent, setLastEvent] = useState("向左滑动查看 open / close 事件中的 name");
  return (
    <div>
      <MpSwipeCell name="order-1001" right={<MpButton status="danger" style={{ height: "100%", borderRadius: 0 }}>删除</MpButton>}
        onOpen={({ name, position }) => setLastEvent(`open: name=${name}, position=${position}`)}
        onClose={({ name, position }) => setLastEvent(`close: name=${name}, position=${position}`)}>
        <MpCell title="左滑显示操作" border />
      </MpSwipeCell>
      <p role="status">{lastEvent}</p>
    </div>
  );
}
