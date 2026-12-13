import { useCallback, useState } from "react";
import type { DialogBeforeClose } from "@maple-design/ui-react/dialog";

export default function DialogGuardProtocol() {
  const [open, setOpen] = useState(false);
  const [allowed, setAllowed] = useState(false);
  const [mode, setMode] = useState("promise");
  const [status, setStatus] = useState("");
  const check = useCallback<DialogBeforeClose>(({ action }, done, { signal }) => {
    setStatus("Waiting: " + action);
    function wait(complete: (allow: boolean) => void) {
      const timer = setTimeout(() => {
        setStatus(allowed ? "Allowed" : "Rejected");
        complete(allowed);
      }, 500);
      signal.addEventListener("abort", () => {
        clearTimeout(timer);
        complete(false);
      }, { once: true });
    }
    if (mode === "done") {
      wait(done);
      return;
    }
    return new Promise<boolean>(wait);
  }, [allowed, mode]);
  return (
    <MpSpace direction="column" align="stretch">
      <MpSwitch aria-label="Allow closing" value={allowed} onChange={value => setAllowed(value === true)} />
      <MpForm.Item layout="vertical" size="sm" label="mode">
        <MpRadio.Group value={mode} onValueChange={value => setMode(String(value))} aria-label="mode"
          options={[{ value: "promise", label: "Promise" }, { value: "done", label: "done callback" }]}
          variant="enclosed" size="sm" />
      </MpForm.Item>
      <MpButton onClick={() => setOpen(true)}>Open</MpButton>
      <MpDialog open={open} onOpenChange={setOpen} beforeClose={check} onGuardError={() => setStatus("Error")}>
        <span>Close with beforeClose</span>
      </MpDialog>
      <p role="status">{status}</p>
    </MpSpace>
  );
}
