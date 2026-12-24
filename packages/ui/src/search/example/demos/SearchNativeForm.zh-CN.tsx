import { useId, useRef, useState } from "react";
import type { FormInstance } from "@maple-design/ui-react/form";

export default function SearchNativeForm() {
  const uid = useId();
  const formId = "native-search-form-" + uid;
  const inputId = "native-search-query-" + uid;
  const helpId = "native-search-help-" + uid;
  const formRef = useRef<FormInstance>(null);
  const [query, setQuery] = useState<string | null>("report");
  const [waiting, setWaiting] = useState(false);
  const [loadingMode, setLoadingMode] = useState<"default" | "line">("default");
  const [searchEvents, setSearchEvents] = useState(0);
  const [submitted, setSubmitted] = useState<Array<[string, string]>>([]);

  function submit() {
    if (waiting || !formRef.current) return;
    setSubmitted(
      [...new FormData(formRef.current).entries()].map(([key, val]) => [
        key,
        String(val),
      ]),
    );
  }

  return (
    <section>
      <p>编辑历史弹层后提交，关键词只提交一份。</p>
      <MpSpace wrap>
        <MpButton
          htmlType="button"
          onClick={() => setWaiting((prev) => !prev)}
        >
          切换等待
        </MpButton>
        <MpButton
          htmlType="button"
          onClick={() =>
            setLoadingMode((prev) => (prev === "default" ? "line" : "default"))
          }
        >
          切换加载布局
        </MpButton>
      </MpSpace>
      <MpForm id={formId} ref={formRef} onSubmit={submit}>
        <MpSearch
          value={query}
          onValueChange={setQuery}
          label="关键词"
          editMode="popup"
          recentSearches={["report", "invoice"]}
          loading={waiting}
          loadingMode={loadingMode}
          id={inputId}
          name="keyword"
          form={formId}
          required
          aria-describedby={helpId}
          onSearch={() => setSearchEvents((prev) => prev + 1)}
        />
        <p id={helpId}>输入即时更新；HTML 必填校验关联此表单。</p>
        <MpButton htmlType="submit" disabled={waiting}>
          记录原生表单
        </MpButton>
      </MpForm>
      <p>阅读预览</p>
      <MpSearch
        value={query}
        readPretty
        loading={waiting}
        loadingMode={loadingMode}
      />
      <pre style={{ maxWidth: "100%", overflowX: "auto" }} role="status">
        {JSON.stringify({
          submitted,
          searchEvents,
          query,
          waiting,
          loadingMode,
        })}
      </pre>
    </section>
  );
}
