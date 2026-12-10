import { useCallback, useLayoutEffect, useRef, useState } from "react";
import type { SectionHeadingLevel, SectionMarkerPlacement, SectionSize, SectionStatus, SectionVariant } from "@maple-design/ui-react/section";

const sizes = ["xs", "sm", "md", "lg", "xl"] as const;
const levels = [1, 2, 3, 4, 5, 6] as const;
const variants = ["plain", "heading-line", "tonal", "outline"] as const;
const statuses = ["default", "info", "success", "warning", "danger"] as const;

function formatMetrics(element: Element, gap: string) {
  return `字号 ${getComputedStyle(element).fontSize} · 上方间距 ${gap}`;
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
      <span>分区尺寸</span>
      <MpRadioGroup value={size} onValueChange={value => value && setSize(value as SectionSize)} aria-label="分区尺寸">
        {sizes.map(value => <MpRadio key={value} value={value}>{value}</MpRadio>)}
      </MpRadioGroup>
      <span>标题层级</span>
      <MpRadioGroup value={level} onValueChange={value => value && setLevel(Number(value) as SectionHeadingLevel)} aria-label="标题层级">
        {levels.map(value => <MpRadio key={value} value={value}>h{value}</MpRadio>)}
      </MpRadioGroup>
      <MpRadioGroup value={variant} onValueChange={value => value && setVariant(value as SectionVariant)} aria-label="分组风格">
        {variants.map(value => <MpRadio key={value} value={value}>{value}</MpRadio>)}
      </MpRadioGroup>
      <MpRadioGroup value={status} onValueChange={value => value && setStatus(value as SectionStatus)} aria-label="分组状态">
        {statuses.map(value => <MpRadio key={value} value={value}>{value}</MpRadio>)}
      </MpRadioGroup>
      <MpSpace wrap>
        <MpCheckbox checked={showTitle} onValueChange={value => setShowTitle(value === true)}>显示标题</MpCheckbox>
        <MpCheckbox checked={showDescription} onValueChange={value => setShowDescription(value === true)}>显示描述</MpCheckbox>
        <MpCheckbox checked={showMarker} onValueChange={value => setShowMarker(value === true)}>显示色条</MpCheckbox>
        <MpCheckbox checked={showContent} onValueChange={value => setShowContent(value === true)}>显示正文</MpCheckbox>
      </MpSpace>
      <MpRadioGroup
        value={markerPlacement}
        disabled={!showMarker}
        onValueChange={value => value && setPreferredPlacement(value as SectionMarkerPlacement)}
        aria-label="色条位置"
      >
        <MpRadio value="title" disabled={!showTitle}>标题旁</MpRadio>
        <MpRadio value="section">整个分区</MpRadio>
      </MpRadioGroup>
      <output>
        尺寸 {size} · 标题层级 h{level}
        {showTitle && <><br />标题 · {titleMetrics}</>}
        {showDescription && <><br />说明 · {descriptionMetrics}</>}
      </output>
      <div ref={preview} onTransitionEnd={measureText}>
        <MpSection
          size={size}
          headingLevel={level}
          markerPlacement={markerPlacement}
          variant={variant}
          status={status}
          showMarker={showMarker}
          title={showTitle ? "成员权限" : undefined}
          description={showDescription ? "权限变更将应用到所有项目成员。" : undefined}
        >
          {showContent && <span>管理员可以邀请成员。</span>}
        </MpSection>
      </div>
    </MpSpace>
  );
}
