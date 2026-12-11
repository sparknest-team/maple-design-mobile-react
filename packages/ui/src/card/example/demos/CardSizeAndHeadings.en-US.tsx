import { enUS } from "@maple-design/ui-react/locale";

export default function CardSizeAndHeadings() {
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div style={{ display: "grid", gap: 12 }}>
        <MpCard headingLevel={3} size="sm" title="Compact summary">For a compact list.</MpCard>
        <MpCard headingLevel={4} size="md" title="Summary details">This heading is one level below the summary.</MpCard>
        <MpCard headingLevel={5} size="lg" title="Additional details">A more spacious layout.</MpCard>
      </div>
    </MpLocaleProvider>
  );
}
