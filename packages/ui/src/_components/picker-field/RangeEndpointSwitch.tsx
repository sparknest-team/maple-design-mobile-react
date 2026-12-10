import type { ReactNode } from "react";

interface RangeEndpointSwitchProps {
  className?: string;
  detail?: (index: 0 | 1) => ReactNode;
  buttonClassName?: string;
  labels: readonly string[];
  active: 0 | 1;
  locked?: readonly boolean[];
  disabled?: boolean;
  onActivate: (index: 0 | 1) => void;
  children: (index: 0 | 1) => ReactNode;
}

export function RangeEndpointSwitch({
  className, buttonClassName, detail, labels, active, locked, disabled, onActivate, children,
}: RangeEndpointSwitchProps) {
  return <div className={["mp-range-endpoint-switch", className].filter(Boolean).join(" ")}>
    {([0, 1] as const).map(index => {
      const detailContent = detail?.(index);
      return (
        <button className={buttonClassName} key={index} type="button" disabled={disabled || locked?.[index]}
          aria-description={labels[index]} aria-pressed={active === index} onClick={() => onActivate(index)}>
          <span>{children(index)}</span>
          {detailContent != null && <small>{detailContent}</small>}
        </button>
      );
    })}
  </div>;
}
