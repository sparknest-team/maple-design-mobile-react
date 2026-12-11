import { useState } from "react";
import type { DialogBeforeClose } from "@maple-design/ui-react/dialog";
import Message from "@maple-design/ui-react/message";
import "@maple-design/ui-react/message/style";

const waitForConfirm: DialogBeforeClose = ({ action }, done, { signal }) => {
  if (action !== "confirm") {
    done();
    return;
  }
  const timer = setTimeout(() => {
    done();
    Message.success("confirm");
  }, 1000);
  signal.addEventListener("abort", () => clearTimeout(timer), { once: true });
};

export default function AsyncClose() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <MpButton status="primary" block style={{ marginBottom: 11 }} onClick={() => MpDialog.open({ message: "兰亭临帖 行书如行云流水", beforeClose: waitForConfirm })}>异步关闭</MpButton>
      <MpButton status="warning" block style={{ marginBottom: 11 }} onClick={() => setOpen(true)}>按钮 Loading</MpButton>
      <MpDialog open={open} onOpenChange={setOpen} title="兰亭序" message="兰亭临帖 行书如行云流水" beforeClose={waitForConfirm} />
    </>
  );
}
