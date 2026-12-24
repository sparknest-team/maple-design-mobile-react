import { useState } from "react";

export default function CancelTicketSearch() {
  const [actionValue, setActionValue] = useState<string | null>("");
  return (
    <MpSearch
      value={actionValue}
      onValueChange={setActionValue}
      placeholder="搜索"
      showAction
      actionText="取消"
      aria-label="搜索"
    />
  );
}
