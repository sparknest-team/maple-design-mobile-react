"use client";
import { forwardRef } from "react";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import {
  skeletonProps,
  skeletonLineProps,
  skeletonShapeProps,
  type SkeletonProps,
  type SkeletonLineProps,
  type SkeletonShapeProps,
  type SkeletonSize,
} from "./props";

function finiteNumber(value: SkeletonSize) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}
function length(value: SkeletonSize | undefined) {
  if (typeof value === "string" && /^[-+]?\d+$/.test(value))
    return value + "px";
  return value;
}
const shimmer = <span className="mp-skeleton__shimmer" />;
const SkeletonControl = forwardRef<HTMLDivElement, SkeletonProps>(
  function Skeleton(
    {
      loading = true,
      animation = true,
      title,
      card,
      avatar,
      fullscreen,
      fullscreenZIndex = skeletonProps.fullscreenZIndex.default,
      titleWidth,
      cardHeight,
      avatarSize,
      rows = skeletonProps.rows.default,
      rowsWidth = [],
      template,
      children,
      className,
      ...attrs
    },
    ref,
  ) {
    const total = Math.max(0, Math.floor(finiteNumber(rows)));
    return (
      <div
        {...attrs}
        ref={ref}
        aria-busy={loading}
        className={[
          "mp-skeleton",
          animation && "mp-skeleton--animation",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {!loading ? (
          children
        ) : fullscreen ? (
          <div
            className="mp-skeleton__fullscreen"
            aria-hidden
            style={{ zIndex: finiteNumber(fullscreenZIndex) }}
          >
            {shimmer}
          </div>
        ) : (
          (template ?? (
            <div className="mp-skeleton__content" aria-hidden>
              {card && (
                <div
                  className="mp-skeleton__card"
                  style={{ height: length(cardHeight) }}
                >
                  {shimmer}
                </div>
              )}
              {(avatar || title || total > 0) && (
                <div className="mp-skeleton__article">
                  {avatar && (
                    <div
                      className="mp-skeleton__avatar"
                      style={{
                        width: length(avatarSize),
                        height: length(avatarSize),
                      }}
                    >
                      {shimmer}
                    </div>
                  )}
                  {(title || total > 0) && (
                    <div className="mp-skeleton__section">
                      {title && (
                        <div
                          className="mp-skeleton__title"
                          style={{ width: length(titleWidth) }}
                        >
                          {shimmer}
                        </div>
                      )}
                      {Array.from({ length: total }, (_, i) => (
                        <div
                          key={i}
                          className="mp-skeleton__row"
                          style={{ width: length(rowsWidth[i]) }}
                        >
                          {shimmer}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))
        )}
      </div>
    );
  },
);
const LineControl = forwardRef<HTMLUListElement, SkeletonLineProps>(
  function SkeletonLine(
    {
      rows = 1,
      widths = [],
      lineHeight = 20,
      lineSpacing = 15,
      className,
      ...attrs
    },
    ref,
  ) {
    return (
      <ul
        {...attrs}
        ref={ref}
        aria-hidden
        className={["mp-skeleton-line", className].filter(Boolean).join(" ")}
      >
        {Array.from(
          { length: Number.isFinite(rows) ? Math.max(0, Math.floor(rows)) : 0 },
          (_, i) => (
            <li
              key={i}
              className="mp-skeleton-line__row"
              style={{
                height: lineHeight,
                width: length(widths[i]),
                marginTop: i ? lineSpacing : undefined,
              }}
            />
          ),
        )}
      </ul>
    );
  },
);
const ShapeControl = forwardRef<HTMLDivElement, SkeletonShapeProps>(
  function SkeletonShape(
    { shape = "square", size = "md", className, ...attrs },
    ref,
  ) {
    return (
      <div
        {...attrs}
        ref={ref}
        aria-hidden
        className={[
          "mp-skeleton-shape",
          "mp-skeleton-shape--" + shape,
          "mp-skeleton-shape--" + size,
          className,
        ]
          .filter(Boolean)
          .join(" ")}
      />
    );
  },
);

export const SkeletonLine = withPropsDefaults<
  SkeletonLineProps,
  HTMLUListElement
>(LineControl, skeletonLineProps);
export const SkeletonShape = withPropsDefaults<
  SkeletonShapeProps,
  HTMLDivElement
>(ShapeControl, skeletonShapeProps);
export const Skeleton = Object.assign(
  withPropsDefaults<SkeletonProps, HTMLDivElement>(
    SkeletonControl,
    skeletonProps,
  ),
  {
    Line: SkeletonLine,
    Shape: SkeletonShape,
  },
);
