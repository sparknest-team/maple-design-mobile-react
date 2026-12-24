import { useState } from "react";
import type { MentionOptions } from "@maple-design/ui-react/mention";

const people = [
  { value: "xiaoming", label: "小明" },
  { value: "xiaohong", label: "小红" },
  { value: "lisi", label: "李四" },
];

// 实际业务可以在这里调用接口，并将 signal 传给 fetch。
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
    const timer = setTimeout(
      finish,
      query.toLowerCase().startsWith("x") ? 1400 : 450,
    );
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

export default function SearchMentionCandidates() {
  const [localValue, setLocalValue] = useState<string | null>("");
  const [remoteValue, setRemoteValue] = useState<string | null>("");
  const [autoValue, setAutoValue] = useState<string | null>("");

  return (
    <MpSpace
      direction="column"
      style={{ width: "100%" }}
      size={12}
      data-demo="mention-search-options"
    >
      <p>
        本地候选按账号或姓名筛选；异步搜索时可快速从 @xi 改为
        @lisi，观察下拉加载和最新结果。
      </p>
      <MpMention
        value={localValue}
        onValueChange={setLocalValue}
        atomic
        options={people}
        aria-label="本地人员搜索"
      />
      <MpMention
        value={remoteValue}
        onValueChange={setRemoteValue}
        atomic
        options={searchPeople}
        minSearchLength={2}
        aria-label="异步人员搜索"
      />
      <p>唯一候选自动提交</p>
      <MpMention
        value={autoValue}
        onValueChange={setAutoValue}
        atomic
        options={searchPeople}
        minSearchLength={2}
        searchDelay={250}
        autoCommitSingle
        aria-label="唯一结果自动提交"
      />
      <div>
        本地保存值：<code data-local-value>{localValue}</code>
      </div>
      <div>
        异步保存值：<code data-remote-value>{remoteValue}</code>
      </div>
    </MpSpace>
  );
}
