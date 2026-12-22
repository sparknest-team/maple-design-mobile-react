"use client";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { forwardRef, useContext, useId, type HTMLAttributes, type ReactNode } from "react";
import { FormLayoutContext } from "../form/context";
import { hasContent } from "../trigger/has-content";
import { componentSizes, type ComponentSize, type SemanticStatus } from "../utils/constants";

export type SectionSize = ComponentSize;
export type SectionMarkerPlacement = "title" | "section";
export type SectionStatus = Extract<SemanticStatus, "default" | "info" | "success" | "warning" | "danger">;
export type SectionVariant = "heading-line" | "plain" | "tonal" | "outline";
export type SectionHeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;
export interface SectionSlots {
  children?: ReactNode;
  title?: ReactNode;
  description?: ReactNode;
  extra?: ReactNode;
}
export interface SectionProps extends Omit<HTMLAttributes<HTMLElement>, "title">, SectionSlots {
  size?: SectionSize;
  variant?: SectionVariant;
  status?: SectionStatus;
  showMarker?: boolean;
  markerPlacement?: SectionMarkerPlacement;
  headingLevel?: SectionHeadingLevel;
  flush?: boolean;
}
export type SectionInstance = HTMLElement;
export const sectionProps = {
  id: String, title: {type: String, default: ""}, description: {type: String, default: ""},
  size: {type: String, default: "md", validator: (value: ComponentSize) => componentSizes.includes(value)}, variant: {type: String, default: "heading-line"},
  status: String, showMarker: {type: Boolean, default: false},
  markerPlacement: {type: String, default: "title"}, headingLevel: {type: Number, default: 4, validator: (value: number) => Number.isInteger(value) && value >= 1 && value <= 6},
  flush: {type: Boolean, default: false},
} as const;
const base = "mp-section";
const SectionControl = forwardRef<SectionInstance, SectionProps>(function Section({
  id, title, description, extra, size = "md", variant = "heading-line", status,
  showMarker = false, markerPlacement = "title", headingLevel = 4, flush = false, children, className, ...attrs
}, ref) {
  const uid = useId();
  const layout = useContext(FormLayoutContext);
  const sectionId = id ?? base + "-" + uid;
  const titleId = hasContent(title) ? sectionId + "-title" : undefined;
  const descriptionId = hasContent(description) ? sectionId + "-description" : undefined;
  const Heading = `h${headingLevel}` as const;
  const classes = [base, base + "--variant-" + variant, base + "--" + variant, base + "--size-" + size,
    status && base + "--status-" + status, status && base + "--" + status, flush && base + "--flush",
    layout && base + "--form", className].filter(Boolean).join(" ");
  return <section aria-labelledby={titleId} aria-describedby={descriptionId} {...attrs} ref={ref} id={sectionId} className={classes}>
    <div className={base + "__surface" + (showMarker && markerPlacement === "section" ? " " + base + "__surface--marked" : "")}>
      {(titleId || descriptionId || hasContent(extra)) && <div className={base + "__header"}>
        <div className={base + "__heading"}>
          {titleId && <div className={base + "__label" + (showMarker && markerPlacement === "title" ? " " + base + "__label--marked" : "")}>
            <Heading id={titleId} className={base + "__title"}>{title}</Heading>
          </div>}
          <span aria-hidden="true" className={base + (variant === "heading-line" ? "__line" : "__spacer")} />
          {hasContent(extra) && <div className={base + "__extra"}>{extra}</div>}
        </div>
        {descriptionId && <div id={descriptionId} className={base + "__description"}>{description}</div>}
      </div>}
      {hasContent(children, { preserveEmptyText: true }) && <div className={base + "__content" + (layout === "inline" ? " " + base + "__content--inline" : "")}>{children}</div>}
    </div>
  </section>;
});

export const Section = withPropsDefaults<SectionProps, SectionInstance>(
  SectionControl, sectionProps,
);
