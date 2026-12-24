import { useState } from "react";

export default function CancelTicketSearch() {
  const [actionValue, setActionValue] = useState<string | null>("");
  return (
    <MpSearch
      value={actionValue}
      onValueChange={setActionValue}
      placeholder="Search"
      showAction
      actionText="Cancel"
      aria-label="Search"
    />
  );
}
