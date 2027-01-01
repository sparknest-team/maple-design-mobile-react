import { useCallback, useEffect, useRef, useState } from "react";
import type { CardProps, CardSize } from "@maple-design/ui-react/card";

type HeadingLevel = NonNullable<CardProps["headingLevel"]>;

const sizes: readonly CardSize[] = ["xs", "sm", "md", "lg", "xl"];
const levels: readonly HeadingLevel[] = [1, 2, 3, 4, 5, 6];

function formatMetrics(element: Element, gap: string) {
  const fontSize = getComputedStyle(element).fontSize;
  return `font size ${fontSize} · gap above ${gap}`;
}

export default function CardSizeAndHeadings() {
  const [size, setSize] = useState<CardSize>("md");
  const [level, setLevel] = useState<HeadingLevel | "default">("default");
  const [showDescription, setShowDescription] = useState(true);
  const [showContent, setShowContent] = useState(true);
  const preview = useRef<HTMLDivElement>(null);
  const [titleMetrics, setTitleMetrics] = useState("");
  const [descriptionMetrics, setDescriptionMetrics] = useState("");

  const measureText = useCallback(() => {
    const container = preview.current?.querySelector<HTMLElement>(".mp-card__container");
    const title = container?.querySelector(".mp-card__title-text");
    const description = container?.querySelector(".mp-card__description");
    if (!container || !title?.parentElement) return;
    setTitleMetrics(formatMetrics(title, getComputedStyle(title.parentElement).marginTop));
    setDescriptionMetrics(description ? formatMetrics(description, getComputedStyle(description).marginTop) : "");
  }, []);

  useEffect(() => {
    measureText();
  }, [measureText, size, level, showDescription, showContent]);

  return (
    <MpSpace direction="column" align="stretch">
      <span>Card size</span>
      <MpRadioGroup
        value={size}
        aria-label="Card size"
        onChange={(next) => {
          if (sizes.includes(next as CardSize)) setSize(next as CardSize);
        }}
      >
        {sizes.map((value) => (
          <MpRadio key={value} value={value}>
            {value}
          </MpRadio>
        ))}
      </MpRadioGroup>
      <span>Heading level</span>
      <MpRadioGroup
        value={level}
        aria-label="Heading level"
        onChange={(next) => {
          if (next === "default" || levels.includes(next as HeadingLevel)) {
            setLevel(next as HeadingLevel | "default");
          }
        }}
      >
        <MpRadio value="default">Default</MpRadio>
        {levels.map((value) => (
          <MpRadio key={value} value={value}>
            h{value}
          </MpRadio>
        ))}
      </MpRadioGroup>
      <MpCheckbox checked={showDescription} onChange={(next) => setShowDescription(next === true)}>
        Show description
      </MpCheckbox>
      <MpCheckbox checked={showContent} onChange={(next) => setShowContent(next === true)}>
        Show content
      </MpCheckbox>
      <output>
        Size {size} · Heading {level === "default" ? "Default" : `h${level}`}
        <br />
        Title · {titleMetrics}
        {showDescription && (
          <>
            <br />
            Description · {descriptionMetrics}
          </>
        )}
      </output>
      <div ref={preview} onTransitionEnd={measureText}>
        <MpCard
          size={size}
          headingLevel={level === "default" ? undefined : level}
          title="Project overview"
          description={showDescription ? "Project settings apply to the entire team." : undefined}
        >
          {showContent && <span>Administrators can invite members.</span>}
        </MpCard>
      </div>
    </MpSpace>
  );
}
