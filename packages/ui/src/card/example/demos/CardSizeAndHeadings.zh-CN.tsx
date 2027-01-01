import { useCallback, useEffect, useRef, useState } from "react";
import type { CardProps, CardSize } from "@maple-design/ui-react/card";

type HeadingLevel = NonNullable<CardProps["headingLevel"]>;

const sizes: readonly CardSize[] = ["xs", "sm", "md", "lg", "xl"];
const levels: readonly HeadingLevel[] = [1, 2, 3, 4, 5, 6];

function formatMetrics(element: Element, gap: string) {
  const fontSize = getComputedStyle(element).fontSize;
  return `字号 ${fontSize} · 上方间距 ${gap}`;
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
      <span>卡片尺寸</span>
      <MpRadioGroup
        value={size}
        aria-label="卡片尺寸"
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
      <span>标题层级</span>
      <MpRadioGroup
        value={level}
        aria-label="标题层级"
        onChange={(next) => {
          if (next === "default" || levels.includes(next as HeadingLevel)) {
            setLevel(next as HeadingLevel | "default");
          }
        }}
      >
        <MpRadio value="default">默认</MpRadio>
        {levels.map((value) => (
          <MpRadio key={value} value={value}>
            h{value}
          </MpRadio>
        ))}
      </MpRadioGroup>
      <MpCheckbox checked={showDescription} onChange={(next) => setShowDescription(next === true)}>
        显示描述
      </MpCheckbox>
      <MpCheckbox checked={showContent} onChange={(next) => setShowContent(next === true)}>
        显示正文
      </MpCheckbox>
      <output>
        尺寸 {size} · 标题层级 {level === "default" ? "默认" : `h${level}`}
        <br />
        标题 · {titleMetrics}
        {showDescription && (
          <>
            <br />
            说明 · {descriptionMetrics}
          </>
        )}
      </output>
      <div ref={preview} onTransitionEnd={measureText}>
        <MpCard
          size={size}
          headingLevel={level === "default" ? undefined : level}
          title="项目概览"
          description={showDescription ? "项目设置适用于整个团队。" : undefined}
        >
          {showContent && <span>管理员可以邀请成员。</span>}
        </MpCard>
      </div>
    </MpSpace>
  );
}
