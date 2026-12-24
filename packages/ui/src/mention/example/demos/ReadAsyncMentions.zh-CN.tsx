import { useState } from "react";
import type {
  MentionOptions,
  MentionTokenValue,
} from "@maple-design/ui-react/mention";

const people = [
  { value: "xiaoming", label: "小明" },
  { value: "lisi", label: "李四" },
];

const fallbackOption = (value: MentionTokenValue) =>
  value === "shuai.meng" ? { label: "孟帅" } : undefined;

const searchPeople: MentionOptions = (query, { signal }) =>
  new Promise((resolve) => {
    const finish = () => {
      signal.removeEventListener("abort", cancel);
      const keyword = query.toLowerCase();
      resolve(
        people.filter(
          (person) =>
            person.value.includes(keyword) || person.label.includes(query),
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
  const [content, setContent] = useState<string | null>("请联系 @[shuai.meng]");
  const [readPretty, setReadPretty] = useState(false);

  return (
    <MpSpace
      direction="column"
      style={{ width: "100%" }}
      size={12}
      data-demo="async-read-pretty"
    >
      <p>
        输入 @xiaoming 并选择小明，再输入 @lisi
        搜索其他人员，然后切换阅读态查看反显。
      </p>
      <MpMention
        value={content}
        onValueChange={setContent}
        atomic
        type="textarea"
        options={searchPeople}
        fallbackOption={fallbackOption}
        readPretty={readPretty}
        aria-label="异步人员提及"
      />
      <MpButton onClick={() => setReadPretty((prev) => !prev)}>
        {readPretty ? "切换到编辑态" : "切换到阅读态"}
      </MpButton>
      <div>
        保存值：<code data-mention-model>{content}</code>
      </div>
    </MpSpace>
  );
}
