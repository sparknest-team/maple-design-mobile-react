import { useCallback, useLayoutEffect, useRef, useState } from "react";
import type { SectionHeadingLevel, SectionMarkerPlacement, SectionSize, SectionStatus, SectionVariant } from "@maple-design/ui-react/section";

const sizes = ["xs", "sm", "md", "lg", "xl"] as const;
const levels = [1, 2, 3, 4, 5, 6] as const;
const variants = ["plain", "heading-line", "tonal", "outline"] as const;
const statuses = ["default", "info", "success", "warning", "danger"] as const;

function formatMetrics(element: Element, gap: string) {
  return `font size ${getComputedStyle(element).fontSize} · gap above ${gap}`;
}

export default function SectionSizes() {
  const preview = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<SectionSize>("md");
  const [level, setLevel] = useState<SectionHeadingLevel>(4);
  const [variant, setVariant] = useState<SectionVariant>("outline");
  const [status, setStatus] = useState<SectionStatus>("default");
  const [preferredPlacement, setPreferredPlacement] = useState<SectionMarkerPlacement>("title");
  const [showTitle, setShowTitle] = useState(true);
  const [showDescription, setShowDescription] = useState(true);
  const [showMarker, setShowMarker] = useState(true);
  const [showContent, setShowContent] = useState(true);
  const [titleMetrics, setTitleMetrics] = useState("");
  const [descriptionMetrics, setDescriptionMetrics] = useState("");
  const markerPlacement: SectionMarkerPlacement = showTitle ? preferredPlacement : "section";

  const measureText = useCallback(() => {
    const container = preview.current?.querySelector<HTMLElement>(".mp-section__surface");
    if (!container) return;
    const title = container.querySelector(`h${level}`);
    const description = container.querySelector(".mp-section__description");
    setTitleMetrics(title ? formatMetrics(title, getComputedStyle(container).paddingTop) : "");
    setDescriptionMetrics(description ? formatMetrics(description, getComputedStyle(description).marginTop) : "");
  }, [level]);

  useLayoutEffect(() => {
    measureText();
    const view = preview.current?.ownerDocument.defaultView;
    const frame = view?.requestAnimationFrame?.(measureText);
    return () => {
      if (frame !== undefined) view?.cancelAnimationFrame?.(frame);
    };
  }, [measureText, size, level, showTitle, showDescription, variant, status, showMarker, markerPlacement]);

  return (
    <MpSpace direction="column" align="stretch">
      <span>Section size</span>
      <MpRadioGroup value={size} onValueChange={value => value && setSize(value as SectionSize)} aria-label="Section size">
        {sizes.map(value => <MpRadio key={value} value={value}>{value}</MpRadio>)}
      </MpRadioGroup>
      <span>Heading level</span>
      <MpRadioGroup value={level} onValueChange={value => value && setLevel(Number(value) as SectionHeadingLevel)} aria-label="Heading level">
        {levels.map(value => <MpRadio key={value} value={value}>h{value}</MpRadio>)}
      </MpRadioGroup>
      <MpRadioGroup value={variant} onValueChange={value => value && setVariant(value as SectionVariant)} aria-label="Section style">
        {variants.map(value => <MpRadio key={value} value={value}>{value}</MpRadio>)}
      </MpRadioGroup>
      <MpRadioGroup value={status} onValueChange={value => value && setStatus(value as SectionStatus)} aria-label="Section status">
        {statuses.map(value => <MpRadio key={value} value={value}>{value}</MpRadio>)}
      </MpRadioGroup>
      <MpSpace wrap>
        <MpCheckbox checked={showTitle} onValueChange={value => setShowTitle(value === true)}>Show heading</MpCheckbox>
        <MpCheckbox checked={showDescription} onValueChange={value => setShowDescription(value === true)}>Show description</MpCheckbox>
        <MpCheckbox checked={showMarker} onValueChange={value => setShowMarker(value === true)}>Show marker</MpCheckbox>
        <MpCheckbox checked={showContent} onValueChange={value => setShowContent(value === true)}>Show content</MpCheckbox>
      </MpSpace>
      <MpRadioGroup
        value={markerPlacement}
        disabled={!showMarker}
        onValueChange={value => value && setPreferredPlacement(value as SectionMarkerPlacement)}
        aria-label="Marker placement"
      >
        <MpRadio value="title" disabled={!showTitle}>Heading</MpRadio>
        <MpRadio value="section">Entire section</MpRadio>
      </MpRadioGroup>
      <output>
        Size {size} · Heading h{level}
        {showTitle && <><br />Title · {titleMetrics}</>}
        {showDescription && <><br />Description · {descriptionMetrics}</>}
      </output>
      <div ref={preview} onTransitionEnd={measureText}>
        <MpSection
          size={size}
          headingLevel={level}
          markerPlacement={markerPlacement}
          variant={variant}
          status={status}
          showMarker={showMarker}
          title={showTitle ? "Member permissions" : undefined}
          description={showDescription ? "Permission changes apply to all project members." : undefined}
        >
          {showContent && <span>Administrators can invite members.</span>}
        </MpSection>
      </div>
    </MpSpace>
  );
}
