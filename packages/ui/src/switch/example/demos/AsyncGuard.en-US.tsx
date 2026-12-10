import { useCallback, useState } from "react";

const wait = () => new Promise<void>(resolve => setTimeout(resolve, 500));

export default function AsyncGuard() {
  const [result, setResult] = useState("Ready");

  const allow = useCallback(async () => {
    await wait();
    setResult("Allowed");
    return true;
  }, []);
  const deny = useCallback(async () => {
    await wait();
    setResult("Blocked");
    return false;
  }, []);
  const reject = useCallback(async () => {
    await wait();
    setResult("Rejected");
    throw new Error("Demo rejection");
  }, []);

  return <MpSpace direction="column">
    <label>Allow after 500ms <MpSwitch aria-label="Async allow" beforeChange={allow} /></label>
    <label>Return false <MpSwitch aria-label="Async deny" beforeChange={deny} /></label>
    <label>Reject Promise <MpSwitch aria-label="Async rejection" beforeChange={reject} /></label>
    <output aria-live="polite">{result}</output>
  </MpSpace>;
}
