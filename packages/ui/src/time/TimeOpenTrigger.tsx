import type { ReactNode } from "react";

export interface TimeSuffixIconSlotProps {
  focus: boolean;
  popupOpen: boolean;
}

interface TimeOpenTriggerProps extends TimeSuffixIconSlotProps {
  label: string;
  className: string;
  panelId: string;
  disabled: boolean;
  onToggle(): void;
  renderIcon?: (scope: TimeSuffixIconSlotProps) => ReactNode;
}

export function TimeOpenTrigger({focus, popupOpen, label, className, panelId, disabled, onToggle, renderIcon}: TimeOpenTriggerProps) {
  return <button type="button" className={className} data-field-open-trigger="" aria-label={label} disabled={disabled}
    aria-expanded={popupOpen} aria-haspopup="dialog" aria-controls={popupOpen ? panelId : undefined}
    onMouseDown={event => event.preventDefault()}
    onClick={event => { event.stopPropagation(); onToggle(); }}>
    {renderIcon ? renderIcon({focus, popupOpen}) : (
      <svg className="mp-svg-icon" viewBox="0 0 48 48" width="1em" height="1em" fill="none"
        stroke="currentColor" strokeWidth={4} aria-hidden="true" focusable="false">
        <path d="M24 14v10h9.5m8.5 0c0 9.941-8.059 18-18 18S6 33.941 6 24 14.059 6 24 6s18 8.059 18 18Z"/>
      </svg>
    )}
  </button>;
}
