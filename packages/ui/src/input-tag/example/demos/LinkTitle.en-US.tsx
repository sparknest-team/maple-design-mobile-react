import { useState } from "react";
import type { InputTagValue } from "@maple-design/ui-react/input-tag";

const titles = new Map([["react.dev", "React"], ["github.com", "GitHub"]]);

async function searchLinks(query: string, { signal }: { signal: AbortSignal }) {
  const address = query.trim();
  let url: URL;
  try {
    url = new URL(address);
  } catch {
    return [];
  }
  const title = titles.get(url.hostname);
  if (!["http:", "https:"].includes(url.protocol) || !title) return [];
  await new Promise<void>((resolve, reject) => {
    const timer = setTimeout(() => {
      signal.removeEventListener("abort", cancel);
      resolve();
    }, 400);
    function cancel() {
      clearTimeout(timer);
      reject(signal.reason);
    }
    if (signal.aborted) cancel();
    else signal.addEventListener("abort", cancel, { once: true });
  });
  return [{ value: address, label: title }];
}

export default function LinkTitle() {
  const [links, setLinks] = useState<InputTagValue>([]);
  const [submitted, setSubmitted] = useState<InputTagValue>();
  const [error, setError] = useState(false);

  return (
    <form onSubmit={event => { event.preventDefault(); setSubmitted(links); }}>
      <MpSpace direction="column" style={{ width: "100%" }} size={12}>
        <p style={{ margin: 0 }}>Paste or type https://react.dev or https://github.com and wait for its title.</p>
        <MpInputTag
          editMode="direct"
          value={links}
          onValueChange={setLinks}
          options={searchLinks}
          aria-label="Paste or type a link"
          placeholder="Paste or type a link"
          minSearchLength={8}
          autoCommitSingle
          uniqueValue
          clearable
          onSearch={() => setError(false)}
          onLoadError={() => setError(true)}
        />
        {error && <p role="alert" style={{ margin: 0 }}>Could not load the page title.</p>}
        <div>
          <MpButton htmlType="submit" disabled={!Array.isArray(links) || !links.length}>
            Submit links
          </MpButton>
        </div>
        {submitted !== undefined && <pre role="status" style={{ margin: 0 }}>{JSON.stringify({ links: submitted }, null, 2)}</pre>}
      </MpSpace>
    </form>
  );
}
