import { useCallback, useState } from "react";
import type { CascaderOption, CascaderProps } from "@maple-design/ui-react/cascader";

type LoadMore = NonNullable<CascaderProps["loadMore"]>;
type Done = Parameters<LoadMore>[1];
const roots = (): CascaderOption[] => [{ value: "root", label: "Remote group", isLeaf: false }];

export default function LoadMore() {
  const [options, setOptions] = useState(roots);
  const [pending, setPending] = useState<Done[]>([]);
  const [stale, setStale] = useState<Done[]>([]);
  const [status, setStatus] = useState("Expand Remote group, then settle below");
  const loadMore = useCallback<LoadMore>((_, done) => {
    setPending(requests => [...requests, done]);
  }, []);
  function settle(success: boolean) {
    for (const done of pending) {
      done(success ? [{ value: "leaf", label: "Loaded child", isLeaf: true }] : undefined);
    }
    setPending([]);
    setStatus(success ? "Children received" : "Retry by expanding again");
  }
  function replace() {
    setStale(previous => [...previous, ...pending]);
    setPending([]);
    setOptions(roots());
    setStatus("Data replaced; old callbacks are invalid");
  }
  function finishOld() {
    for (const done of stale) done([{ value: "stale", label: "Stale child", isLeaf: true }]);
    setStale([]);
    setStatus("Old responses must not add Stale child");
  }
  return (
    <MpSpace direction="column" size="lg">
      <MpCascader editMode="direct" options={options} loadMore={loadMore} placeholder="Expand remote group" />
      <MpCascaderPanel options={options} loadMore={loadMore} />
      <MpSpace wrap>
        <MpButton onClick={() => settle(true)} disabled={!pending.length}>Resolve</MpButton>
        <MpButton onClick={() => settle(false)} disabled={!pending.length}>Retry</MpButton>
        <MpButton onClick={replace}>Replace data</MpButton>
        <MpButton onClick={finishOld} disabled={!stale.length}>Resolve old</MpButton>
      </MpSpace>
      <p role="status">{status}</p>
      <p>Call done(children) to add children or done() to allow another attempt.</p>
    </MpSpace>
  );
}
