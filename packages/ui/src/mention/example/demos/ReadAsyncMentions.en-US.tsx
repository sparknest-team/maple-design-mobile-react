import { useState } from "react";
import type {
  MentionOptions,
  MentionTokenValue,
} from "@maple-design/ui-react/mention";

const people = [
  { value: "xiaoming", label: "Alex" },
  { value: "lisi", label: "Sam Lee" },
];

const fallbackOption = (value: MentionTokenValue) =>
  value === "shuai.meng" ? { label: "Shuai Meng" } : undefined;

const searchPeople: MentionOptions = (query, { signal }) =>
  new Promise((resolve) => {
    const finish = () => {
      signal.removeEventListener("abort", cancel);
      const keyword = query.toLowerCase();
      resolve(
        people.filter(
          (person) =>
            person.value.includes(keyword) ||
            person.label.toLowerCase().includes(keyword),
        ),
      );
    };
    const timer = setTimeout(finish, 500);
    const cancel = () => {
      clearTimeout(timer);
      resolve([]);
    };
    if (signal.aborted) {
      cancel();
    } else {
      signal.addEventListener("abort", cancel, { once: true });
    }
  });

export default function ReadAsyncMentions() {
  const [content, setContent] = useState<string | null>("Contact @[shuai.meng]");
  const [readPretty, setReadPretty] = useState(false);

  return (
    <MpSpace
      direction="column"
      style={{ width: "100%" }}
      size={12}
      data-demo="async-read-pretty"
    >
      <p>Select @xiaoming, search @lisi, then switch to reading mode.</p>
      <MpMention
        value={content}
        onValueChange={setContent}
        atomic
        type="textarea"
        options={searchPeople}
        fallbackOption={fallbackOption}
        readPretty={readPretty}
        aria-label="Asynchronous mentions"
      />
      <MpButton onClick={() => setReadPretty((prev) => !prev)}>
        {readPretty ? "Edit" : "Read"}
      </MpButton>
      <div>
        Model: <code data-mention-model>{content}</code>
      </div>
    </MpSpace>
  );
}
