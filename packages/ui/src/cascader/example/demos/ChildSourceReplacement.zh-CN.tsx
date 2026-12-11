import { useCallback, useRef, useState } from "react";
import type { CascaderLoader, CascaderOption } from "@maple-design/ui-react/cascader";

type Complete = Parameters<CascaderLoader>[1];

function createDirectory() {
  const berths: CascaderOption[] = [{ value: "berth", label: "原泊位" }];
  return {
    options: [{ value: "port", label: "港口", children: berths }],
    replaceBerth() { berths[0] = { value: "berth", label: "新泊位" }; },
  };
}

export default function ChildSourceReplacement() {
  const [directory] = useState(createDirectory);
  const [replaced, setReplaced] = useState(false);
  const [requested, setRequested] = useState({ old: false, current: false });
  const oldRequest = useRef<Complete | null>(null);
  const currentRequest = useRef<Complete | null>(null);
  const loadMore: CascaderLoader = useCallback((option, done) => {
    if (option.label === "原泊位") {
      oldRequest.current = done;
      setRequested(value => ({ ...value, old: true }));
    } else {
      currentRequest.current = done;
      setRequested(value => ({ ...value, current: true }));
    }
  }, []);

  return (
    <section>
      <MpButton disabled={!requested.old || replaced} onClick={() => {
        directory.replaceBerth();
        setReplaced(true);
      }}>替换泊位</MpButton>
      <MpButton disabled={!replaced || !requested.current}
        onClick={() => oldRequest.current?.([{ value: "old", label: "旧请求子项", isLeaf: true }])}>交付旧请求</MpButton>
      <MpButton disabled={!requested.current}
        onClick={() => currentRequest.current?.([{ value: "new", label: "新泊位子项", isLeaf: true }])}>交付当前请求</MpButton>
      <MpCascaderPanel options={directory.options} loadMore={loadMore} />
    </section>
  );
}
