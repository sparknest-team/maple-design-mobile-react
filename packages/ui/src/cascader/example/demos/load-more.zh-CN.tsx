import { useCallback, useState } from "react";
import type { CascaderOption, CascaderProps } from "@maple-design/ui-react/cascader";

type LoadMore = NonNullable<CascaderProps["loadMore"]>;
type Done = Parameters<LoadMore>[1];
const roots = (): CascaderOption[] => [{ value: "root", label: "远程分组", isLeaf: false }];

export default function LoadMore() {
  const [options, setOptions] = useState(roots);
  const [pending, setPending] = useState<Done[]>([]);
  const [stale, setStale] = useState<Done[]>([]);
  const [status, setStatus] = useState("展开 远程分组 后选择返回结果");
  const loadMore = useCallback<LoadMore>((_, done) => {
    setPending(requests => [...requests, done]);
  }, []);
  function settle(success: boolean) {
    for (const done of pending) {
      done(success ? [{ value: "leaf", label: "已加载子项", isLeaf: true }] : undefined);
    }
    setPending([]);
    setStatus(success ? "子项已返回" : "done() 结束等待，可重新展开重试");
  }
  function replace() {
    setStale(previous => [...previous, ...pending]);
    setPending([]);
    setOptions(roots());
    setStatus("已替换数据，旧回调失效");
  }
  function finishOld() {
    for (const done of stale) done([{ value: "stale", label: "过期子项", isLeaf: true }]);
    setStale([]);
    setStatus("旧请求已返回，不应出现 过期子项");
  }
  return (
    <MpSpace direction="column" size="lg">
      <MpCascader editMode="direct" options={options} loadMore={loadMore} placeholder="展开远程分组" />
      <MpCascaderPanel options={options} loadMore={loadMore} />
      <MpSpace wrap>
        <MpButton onClick={() => settle(true)} disabled={!pending.length}>返回子项</MpButton>
        <MpButton onClick={() => settle(false)} disabled={!pending.length}>结束并重试</MpButton>
        <MpButton onClick={replace}>替换数据</MpButton>
        <MpButton onClick={finishOld} disabled={!stale.length}>返回旧请求</MpButton>
      </MpSpace>
      <p role="status">{status}</p>
      <p>调用 done(children) 加入子项，调用 done() 后可以重试。</p>
    </MpSpace>
  );
}
