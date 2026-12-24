import { useState } from "react";
import type { InputTagValue } from "@maple-design/ui-react/input-tag";

const titles: Record<string, string> = { "vuejs.org": "Vue.js", "github.com": "GitHub" };

export default function LinkTitle() {
  const [links, setLinks] = useState<InputTagValue>([]);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState<InputTagValue | undefined>(undefined);

  async function searchLinks(query: string, { signal }: { signal: AbortSignal }) {
    let url: URL;
    try {
      url = new URL(query.trim());
      if (!["http:", "https:"].includes(url.protocol) || !url.hostname.includes(".")) {
        return [];
      }
    } catch {
      return [];
    }
    const title = titles[url.hostname];
    if (!title) {
      return [];
    }
    setError("");
    await new Promise<void>((resolve, reject) => {
      const cancel = () => {
        clearTimeout(timer);
        reject(new DOMException("Aborted", "AbortError"));
      };
      const timer = setTimeout(() => {
        signal.removeEventListener("abort", cancel);
        resolve();
      }, 400);
      if (signal.aborted) {
        cancel();
      } else {
        signal.addEventListener("abort", cancel, { once: true });
      }
    });
    return [{ value: query.trim(), label: title }];
  }

  const hasLinks = Array.isArray(links) && links.length > 0;

  return (
    <MpSpace direction="column" style={{ width: "100%" }} size={12}>
      <p style={{ margin: 0 }}>
        粘贴或输入 https://vuejs.org 或 https://github.com；唯一结果自动添加，模型保存原始链接。
      </p>
      <MpInputTag
        value={links}
        onValueChange={setLinks}
        options={searchLinks}
        minSearchLength={8}
        searchDelay={300}
        autoCommitSingle
        uniqueValue
        placeholder="粘贴或输入链接"
        aria-label="粘贴或输入链接"
        clearable
        onLoadError={() => setError("获取标题失败，请重试")}
      />
      {error && (
        <p role="alert" style={{ margin: 0 }}>
          {error}
        </p>
      )}
      <div>
        <MpButton disabled={!hasLinks} onClick={() => setSubmitted(Array.isArray(links) ? [...links] : links)}>
          提交
        </MpButton>
      </div>
      {submitted !== undefined && (
        <pre aria-live="polite" style={{ margin: 0 }}>
          {JSON.stringify({ links: submitted }, null, 2)}
        </pre>
      )}
    </MpSpace>
  );
}
