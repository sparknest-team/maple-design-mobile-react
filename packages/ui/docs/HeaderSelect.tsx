import { IconDown } from "@maple-design/icons-react";
import { useEffect, useRef, type ReactNode } from "react";

interface HeaderSelectProps {
  label: string;
  icon: ReactNode;
  value: string;
  options: readonly { value: string; label: string }[];
  onChange: (value: string) => void;
}

export function HeaderSelect({ label, icon, value, options, onChange }: HeaderSelectProps) {
  const details = useRef<HTMLDetailsElement>(null);
  const trigger = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = details.current;
    if (!element) return;
    function closeOutside(event: PointerEvent) {
      if (element && event.target instanceof Node && !element.contains(event.target)) {
        element.open = false;
      }
    }
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, []);

  function close() {
    trigger.current?.focus();
    if (details.current) details.current.open = false;
  }

  return (
    <details className="site-header-select" name="header-settings" ref={details}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
      }}
      onKeyDown={event => {
        if (event.key !== "Escape" || !event.currentTarget.open) return;
        event.preventDefault();
        event.stopPropagation();
        close();
      }}>
      <summary className="site-action" aria-label={label} title={label} ref={trigger}>
        {icon}
        <IconDown className="site-action-chevron" aria-hidden="true" />
      </summary>
      <div className="site-header-options">
        {options.map(option => (
          <button key={option.value} type="button" aria-pressed={value === option.value}
            onClick={() => {
              close();
              onChange(option.value);
            }}>
            {option.label}
            {value === option.value && <span aria-hidden="true">✓</span>}
          </button>
        ))}
      </div>
    </details>
  );
}
