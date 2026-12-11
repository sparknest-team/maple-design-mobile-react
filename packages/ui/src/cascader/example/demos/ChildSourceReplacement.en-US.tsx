import { useCallback, useRef, useState } from "react";
import type { CascaderLoader, CascaderOption } from "@maple-design/ui-react/cascader";

type Complete = Parameters<CascaderLoader>[1];

function createDirectory() {
  const berths: CascaderOption[] = [{ value: "berth", label: "Original berth" }];
  return {
    options: [{ value: "port", label: "Port", children: berths }],
    replaceBerth() { berths[0] = { value: "berth", label: "Replacement berth" }; },
  };
}

export default function ChildSourceReplacement() {
  const [directory] = useState(createDirectory);
  const [replaced, setReplaced] = useState(false);
  const [requested, setRequested] = useState({ old: false, current: false });
  const oldRequest = useRef<Complete | null>(null);
  const currentRequest = useRef<Complete | null>(null);
  const loadMore: CascaderLoader = useCallback((option, done) => {
    if (option.label === "Original berth") {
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
      }}>Replace berth</MpButton>
      <MpButton disabled={!replaced || !requested.current}
        onClick={() => oldRequest.current?.([{ value: "old", label: "Old request child", isLeaf: true }])}>Complete old request</MpButton>
      <MpButton disabled={!requested.current}
        onClick={() => currentRequest.current?.([{ value: "new", label: "Replacement berth child", isLeaf: true }])}>Complete current request</MpButton>
      <MpCascaderPanel options={directory.options} loadMore={loadMore} />
    </section>
  );
}
