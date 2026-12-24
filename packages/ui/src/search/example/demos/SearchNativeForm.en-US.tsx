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
      <p>Edit in history, then submit one native keyword value.</p>
      <MpSpace wrap>
        <MpButton
          htmlType="button"
          onClick={() => setWaiting((prev) => !prev)}
        >
          Toggle waiting
        </MpButton>
        <MpButton
          htmlType="button"
          onClick={() =>
            setLoadingMode((prev) => (prev === "default" ? "line" : "default"))
          }
        >
          Toggle loading layout
        </MpButton>
      </MpSpace>
      <MpForm id={formId} ref={formRef} onSubmit={submit}>
        <MpSearch
          value={query}
          onValueChange={setQuery}
          label="Keywords"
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
        <p id={helpId}>
          Edits update immediately; native required validation belongs to this
          form.
        </p>
        <MpButton htmlType="submit" disabled={waiting}>
          Capture native form
        </MpButton>
      </MpForm>
      <p>Reading preview</p>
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
