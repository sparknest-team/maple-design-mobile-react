import { useEffect, useRef, useState } from "react";
import type { MentionTokenValue } from "@maple-design/ui-react/mention";

const initialNames: Record<string, string> = {
  "shuai.meng": "Shuai Meng",
  xiaoming: "Alex",
  lisi: "Sam Lee",
};

export default function RestoreMentionLabels() {
  const [content, setContent] = useState<string | null>(
    "Contact @[shuai.meng], @[xiaoming], @[lisi]",
  );
  const [saved, setSaved] = useState<string | null>(content);
  const [names, setNames] = useState<Record<string, string>>(initialNames);
  const [generation, setGeneration] = useState(0);
  const [readPretty, setReadPretty] = useState(false);
  const [loading, setLoading] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(
    () => () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    },
    [],
  );

  const fallbackOption = (value: MentionTokenValue) => {
    const label = names[String(value)];
    return label === undefined ? undefined : { label };
  };

  function saveAndReload() {
    setSaved(content);
    if (timerRef.current) clearTimeout(timerRef.current);
    setNames({});
    setGeneration((prev) => prev + 1);
    setLoading(true);
    timerRef.current = setTimeout(() => {
      setNames(initialNames);
      setLoading(false);
    }, 1500);
  }

  return (
    <MpSpace
      direction="column"
      style={{ width: "100%" }}
      size={12}
      data-demo="mention-async-fallback-restore"
    >
      <p>Save and reload to resolve names asynchronously.</p>
      <MpMention
        key={generation}
        value={content}
        onValueChange={setContent}
        atomic
        type="textarea"
        options={[]}
        fallbackOption={fallbackOption}
        readPretty={readPretty}
        aria-label="Reinitialized mentions"
      />
      <MpSpace wrap>
        <MpButton onClick={saveAndReload}>Save and reload</MpButton>
        <MpButton onClick={() => setReadPretty((prev) => !prev)}>
          {readPretty ? "Edit" : "Read"}
        </MpButton>
      </MpSpace>
      <div role="status">{loading ? "Loading names…" : "Names loaded"}</div>
      <div>
        Saved value: <code data-saved-value>{saved}</code>
      </div>
    </MpSpace>
  );
}
