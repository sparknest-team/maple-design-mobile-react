import { ExampleChapters } from "./ComponentExamples";
import { ComponentApi } from "./ComponentApi";

export const temporalPages = {
  date: {name: "Date", label: "日期"},
  "date-range": {name: "DateRange", label: "日期范围"},
  time: {name: "Time", label: "时间"},
  "time-range": {name: "TimeRange", label: "时间范围"},
} as const;

export type TemporalPageId = keyof typeof temporalPages;

export const temporalPageIds = Object.keys(temporalPages) as TemporalPageId[];

export function temporalPageFor(anchor: string) {
  return temporalPageIds.find(page => page === anchor)
    ?? [...temporalPageIds].reverse().find(page => anchor.startsWith(page + "-"));
}

export function temporalRoute(hash: string) {
  const [id, section] = hash.replace(/^components\//, "").split("/");
  const picker = temporalPageIds.find(page => id === page + "-picker" || id === page.replace("-", "") + "picker");
  const page = picker ?? temporalPageFor(id);
  if (!page) return;
  const anchor = section === "picker" || (!section && picker) ? page + "-picker" : section || id;
  return {page, anchor};
}

export function TemporalPage({page, english}: {page: TemporalPageId; english: boolean}) {
  const {name, label} = temporalPages[page];

  return <main id={page} className="ds-md-doc" lang={english ? "en-US" : "zh-CN"}>
    <h1 className="ds-md-heading ds-md-h1">{english ? name : name + " " + label}</h1>
    <p><a className="guide-link" href={"#" + page + "-picker"}>
      {english ? "Standalone " + name + "Picker" : name + "Picker 独立面板"}
    </a>{" · "}<a className="guide-link" href={"#" + page + "-api"}>API</a></p>
    <ExampleChapters id={page} english={english} />
    <ComponentApi page={page} english={english} />
  </main>;
}
