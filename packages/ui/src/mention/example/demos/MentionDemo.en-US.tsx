import { useState } from "react";
import type { MentionTokenValue } from "@maple-design/ui-react/mention";

const people = [{ value: "xiaoming", label: "Alex" }];

export default function MentionDemo() {
  const [content, setContent] = useState<string | null>(
    "Contact @[shuai.meng] Follow up",
  );
  const [fallbackContent, setFallbackContent] = useState<string | null>("");
  const [names, setNames] = useState<Record<string, string>>({
    "shuai.meng": "Shuai Meng",
    xiaoming: "Alex",
  });
  const fallbackOption = (value: MentionTokenValue) => ({
    label: names[String(value)] ?? String(value),
  });

  return (
    <MpSpace direction="column" style={{ width: "100%" }} size={12}>
      <p>Type @ to select a person; Backspace removes a whole mention.</p>
      <MpMention
        value={content}
        onValueChange={setContent}
        atomic
        type="textarea"
        options={people}
        fallbackOption={fallbackOption}
        aria-label="Atomic mentions"
      />
      <MpButton
        onClick={() =>
          setNames((prev) => ({
            ...prev,
            "shuai.meng": "Shuai Meng (updated)",
          }))
        }
      >
        Update mock name
      </MpButton>
      <pre>{content}</pre>
      <p>
        Without options, type @xiaoming and press Enter to resolve the name.
      </p>
      <MpMention
        value={fallbackContent}
        onValueChange={setFallbackContent}
        atomic
        options={[]}
        fallbackOption={fallbackOption}
        aria-label="Fallback only"
      />
      <pre>{fallbackContent}</pre>
    </MpSpace>
  );
}
