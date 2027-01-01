import type { InputProps, InputClearIconSlotProps } from "../input/props";

interface FieldClearButtonProps {
  label: string;
  renderIcon?: InputProps["renderClearIcon"];
  onClear: InputClearIconSlotProps["clear"];
}

export function FieldClearButton({ label, renderIcon, onClear }: FieldClearButtonProps) {
  const clear: InputClearIconSlotProps["clear"] = event => {
    event.stopPropagation();
    onClear(event);
  };
  const buttonProps: InputClearIconSlotProps["buttonProps"] = {
    type: "button",
    className: "mp-field-decorator__clear-btn",
    "aria-label": label,
    onMouseDown: event => event.preventDefault(),
    onClick: clear,
  };

  if (renderIcon) return renderIcon({ clear, buttonProps });
  return <button {...buttonProps}>
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="8" cy="8" r="7" fill="currentColor" opacity=".2" />
      <path d="m5.5 5.5 5 5m0-5-5 5" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  </button>;
}
