import { Activity, useState } from "react";

export default function MentionMirrorLayout() {
  const [active, setActive] = useState(true);
  const [mounted, setMounted] = useState(true);
  const [disabled, setDisabled] = useState(false);
  const [searches, setSearches] = useState(0);
  const [value, setValue] = useState<string | null>(
    "First line\nSecond line\nThird line\n@al",
  );

  return (
    <div>
      <MpSpace wrap>
        <MpButton htmlType="button" onClick={() => setActive((prev) => !prev)}>
          Toggle Activity
        </MpButton>
        <MpButton htmlType="button" onClick={() => setMounted((prev) => !prev)}>
          Unmount / Mount
        </MpButton>
        <MpButton
          htmlType="button"
          onClick={() => setDisabled((prev) => !prev)}
        >
          Toggle disabled
        </MpButton>
      </MpSpace>
      <p>
        Search notifications: {searches}. Scroll the text area, then type @al,
        deactivate and reactivate, then type to check caret alignment.
      </p>
      {mounted && (
        <Activity mode={active ? "visible" : "hidden"}>
          <MpMention
            value={value}
            onValueChange={setValue}
            type="textarea"
            disabled={disabled}
            options={["alice", "alex"]}
            aria-label="Mirror positioning field"
            onSearch={() => setSearches((prev) => prev + 1)}
          />
        </Activity>
      )}
    </div>
  );
}
