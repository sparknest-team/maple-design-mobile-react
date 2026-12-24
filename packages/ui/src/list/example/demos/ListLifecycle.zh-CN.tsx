import { Activity, useCallback, useRef, useState } from "react";
import type { ListInstance } from "@maple-design/ui-react/list";

const rows = Array.from({ length: 100 }, (_, key) => ({ key }));

export default function ListLifecycle() {
  const [active, setActive] = useState(true);
  const [mounted, setMounted] = useState(true);
  const retained = useRef<ListInstance | null>(null);
  const capture = useCallback((instance: ListInstance | null) => {
    if (instance) {
      retained.current = instance;
    }
  }, []);

  return (
    <div>
      <MpSpace wrap>
        <MpButton onClick={() => setActive((value) => !value)}>停用与激活</MpButton>
        <MpButton onClick={() => setMounted((value) => !value)}>挂载与销毁缓存</MpButton>
        <MpButton onClick={() => retained.current?.scrollIntoView({ key: 50, align: "top" })}>
          保留命令：第 51 行
        </MpButton>
      </MpSpace>
      <p>停用或销毁后的命令不再生效，重新激活也不会重放。</p>
      {mounted && (
        <Activity mode={active ? "visible" : "hidden"}>
          <MpList
            ref={capture}
            data={rows}
            virtualListProps={{ height: 100, fixedSize: true, estimatedSize: 20, buffer: 2, itemKey: "key" }}
            renderItem={({ item }) => <div style={{ height: 20 }}>{item.key + 1}</div>}
          />
        </Activity>
      )}
    </div>
  );
}
