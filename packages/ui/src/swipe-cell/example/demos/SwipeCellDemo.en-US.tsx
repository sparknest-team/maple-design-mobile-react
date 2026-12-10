import { useState } from "react";

export default function SwipeCellDemo() {
  const [lastEvent, setLastEvent] = useState("Swipe left to see the name in open and close events");
  return (
    <div>
      <MpSwipeCell name="order-1001" right={<MpButton status="danger" style={{ height: "100%", borderRadius: 0 }}>Remove</MpButton>}
        onOpen={({ name, position }) => setLastEvent(`open: name=${name}, position=${position}`)}
        onClose={({ name, position }) => setLastEvent(`close: name=${name}, position=${position}`)}>
        <MpCell title="Swipe left to show actions" border />
      </MpSwipeCell>
      <p role="status">{lastEvent}</p>
    </div>
  );
}
