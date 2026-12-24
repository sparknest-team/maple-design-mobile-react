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
        Paste or type https://vuejs.org or https://github.com to resolve its title automatically.
      </p>
      <MpInputTag
        value={links}
        onValueChange={setLinks}
        options={searchLinks}
        minSearchLength={8}
        searchDelay={300}
        autoCommitSingle
        uniqueValue
        placeholder="Paste or type a URL"
        aria-label="Paste or type a URL"
        clearable
        onLoadError={() => setError("Could not fetch the title.")}
      />
      {error && (
        <p role="alert" style={{ margin: 0 }}>
          {error}
        </p>
      )}
      <div>
        <MpButton disabled={!hasLinks} onClick={() => setSubmitted(Array.isArray(links) ? [...links] : links)}>
          Submit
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
