import type { LoadingType } from "../button/props";
export function LoadingIndicator({
  type,
  size,
  color,
}: {
  type: LoadingType;
  size: number;
  color: string;
}) {
  const n = (part: string) => `mp-loading__${part}`;
  const dimensions = { width: size, height: size, color };
  return (
    <span className="mp-loading" aria-hidden="true">
      {type === "circle" ? (
        <span className={n("circle")}>
          <span className={n("circle-block")} style={dimensions}>
            <svg viewBox="25 25 50 50">
              <circle cx="50" cy="50" r="20" fill="none" />
            </svg>
          </span>
        </span>
      ) : (
        <span
          className={`${n(type)} ${n(`${type}--numeric`)}`}
          style={dimensions}
        >
          {Array.from(
            { length: { wave: 5, cube: 4, rect: 8, disappear: 3 }[type] },
            (_, i) => (
              <span
                key={i}
                className={`${n(`${type}-item`)} ${n(`${type}-item--numeric`)}`}
                style={{ backgroundColor: color }}
              />
            ),
          )}
        </span>
      )}
    </span>
  );
}
