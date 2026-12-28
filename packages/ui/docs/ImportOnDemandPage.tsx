import { ComponentApi, ComponentApiOutline } from "./ComponentApi";
import englishGuide from "./import-on-demand/guide.en-US.md?raw";
import chineseGuide from "./import-on-demand/guide.zh-CN.md?raw";

export function ImportOnDemandOutline({ english, activeId }: { english: boolean; activeId?: string }) {
  return (
    <>
      <p className="toc-title">{english ? "On this page" : "本页目录"}</p>
      <ComponentApiOutline
        page="import-on-demand"
        english={english}
        activeId={activeId}
        reference={english ? englishGuide : chineseGuide}
      />
    </>
  );
}

export default function ImportOnDemandPage({ english }: { english: boolean }) {
  const locale = english ? "en-US" : "zh-CN";
  return (
    <main className="ds-md-doc" lang={locale}>
      <h1 className="ds-md-heading ds-md-h1">{english ? "Import on demand" : "按需引入"}</h1>
      <ComponentApi page="import-on-demand" english={english} reference={english ? englishGuide : chineseGuide} />
    </main>
  );
}
