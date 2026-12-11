import { useState } from "react";

export default function Labels() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <MpButton status="warning" block style={{ marginBottom: 11 }} onClick={() => setOpen(true)}>定制按钮文字</MpButton>
      <MpDialog open={open} onOpenChange={setOpen} title="兰亭序" message="兰亭临帖 行书如行云流水"
        confirmButtonText="继续" cancelButtonText="退出" />
    </>
  );
}
