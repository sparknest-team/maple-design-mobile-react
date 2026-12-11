import { useRef } from "react";
import type { SwipeCellBeforeCloseArgs } from "@maple-design/ui-react/swipe-cell";

export default function SwipeCellGuard() {
  const confirming = useRef(false);
  async function beforeClose({ position }: SwipeCellBeforeCloseArgs) {
    if (confirming.current) return false;
    if (position !== "right") return true;
    confirming.current = true;
    try {
      const action = await MpDialog.confirm({ title: "Confirm removal?", cancelButtonText: "Cancel", confirmButtonText: "Confirm" });
      return action === "confirm";
    } finally {
      confirming.current = false;
    }
  }
  return (
    <MpSwipeCell beforeClose={beforeClose} right={<MpButton status="danger" style={{ height: "100%", borderRadius: 0 }}>Remove</MpButton>}>
      <MpCell title="Confirm before deleting" border />
    </MpSwipeCell>
  );
}
