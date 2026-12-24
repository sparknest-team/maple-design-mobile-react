import { useCallback, useEffect, useRef, useState } from "react";
import type { MentionOptions } from "@maple-design/ui-react/mention";

export default function MentionManualLoading() {
  const [loading, setLoading] = useState(true);
  const [pending, setPending] = useState(0);
  const [status, setStatus] = useState("等待数据");
  const requestsRef = useRef<Set<(failed?: boolean) => void>>(new Set());

  const settle = useCallback((failed = false) => {
    setStatus(failed ? "请求失败，可继续输入重试" : "数据已返回");
    [...requestsRef.current].forEach((finish) => finish(failed));
  }, []);

  useEffect(() => () => settle(), [settle]);

  const load: MentionOptions = useCallback(
    (query, { signal }) =>
      new Promise((resolve, reject) => {
        const finish = (failed = false) => {
          requestsRef.current.delete(finish);
          setPending(requestsRef.current.size);
          signal.removeEventListener("abort", cancel);
          if (failed) {
            reject(new Error("Candidate request failed"));
          } else {
            resolve(
              ["Alice", "Bob"].filter((name) =>
                name.toLowerCase().includes(query.toLowerCase()),
              ),
            );
          }
        };
        const cancel = () => finish();
        requestsRef.current.add(finish);
        setPending(requestsRef.current.size);
        signal.addEventListener("abort", cancel, { once: true });
      }),
    [],
  );

  return (
    <MpSpace direction="column" style={{ width: "100%" }} size={16}>
      <h4>业务控制</h4>
      <MpSwitch
        value={loading}
        aria-label="业务加载状态"
        onValueChange={(next) => setLoading(next === true)}
      />
      <MpMention
        editMode="direct"
        loading={loading}
        options={["Alice", "Bob"]}
        placeholder="单行输入 @"
        aria-label="单行输入 @"
      />
      <MpMention
        editMode="direct"
        type="textarea"
        loading={loading}
        options={["Alice", "Bob"]}
        placeholder="多行输入 @"
        aria-label="多行输入 @"
      />
      <p>
        loading 只控制显示，两种输入框均可继续编辑。普通事件返回 Promise
        不会触发等待。
      </p>
      <h4>数据源等待</h4>
      <MpMention
        editMode="direct"
        options={load}
        placeholder="输入 @a，手动返回候选数据"
        aria-label="输入 @a，手动返回候选数据"
        onLoadError={() => {}}
      />
      <MpSpace>
        <MpButton disabled={!pending} onClick={() => settle()}>
          返回数据
        </MpButton>
        <MpButton disabled={!pending} onClick={() => settle(true)}>
          模拟失败
        </MpButton>
      </MpSpace>
      <p role="status">{pending ? "请求中，仍可输入" : status}</p>
    </MpSpace>
  );
}
