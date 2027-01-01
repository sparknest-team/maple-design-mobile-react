import { useRef } from "react";
import type { SwipeCellProps } from "@maple-design/ui-react/swipe-cell";

export default function SwipeCellGuard() {
  const confirming = useRef(false);
  const beforeClose: NonNullable<SwipeCellProps["beforeClose"]> = async ({ position }) => {
    if (confirming.current) return false;
    if (position !== "right") return true;
    confirming.current = true;
    try {
      const action = await MpDialog.confirm({ title: "确认删除？", cancelButtonText: "取消", confirmButtonText: "确认" });
      return action === "confirm";
    } finally {
      confirming.current = false;
    }
  }
  return (
    <MpSwipeCell beforeClose={beforeClose} right={<MpButton status="danger" style={{ height: "100%", borderRadius: 0 }}>删除</MpButton>}>
      <MpCell title="删除前确认" border />
    </MpSwipeCell>
  );
}
