import { useState } from "react";
import type { InputTagValue } from "@maple-design/ui-react/input-tag";
import { enUS } from "@maple-design/ui-react/locale";

export default function InputTagFallbackLabels() {
  const [urls, setUrls] = useState<InputTagValue>(["https://react.dev", "https://github.com"]);
  const [titles, setTitles] = useState<Record<string, string>>({});

  function loadTitles() {
    setTitles({ "https://react.dev": "React", "https://github.com": "GitHub" });
  }

  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <MpSpace direction="column" style={{ width: "100%" }} size={12}>
        <MpInputTag
          aria-label="Fallback labels for primitive values"
          value={urls}
          onValueChange={setUrls}
          fallbackOption={value => ({ value, label: titles[String(value)] ?? String(value) })}
          clearable
        />
        <div>
          <MpButton onClick={loadTitles}>Load mock titles</MpButton>
        </div>
        <pre style={{ margin: 0 }}>{JSON.stringify(urls, null, 2)}</pre>
      </MpSpace>
    </MpLocaleProvider>
  );
}
