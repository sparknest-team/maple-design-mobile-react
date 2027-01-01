"use client";
import { IconCheck } from "@maple-design/icons-react/icon-check";
import { dateDefaults } from "../locale/defaults/date";
import { useI18n } from "../locale/runtime";
import type { DateShortcut } from "./use-date-panel-tools";

export interface ShortcutDescriptor {
  disabled: boolean;
  selected?: boolean;
  summary?: string;
}

interface ShortcutProps {
  shortcuts: readonly DateShortcut[];
  disabled?: (shortcut: DateShortcut) => boolean;
  describe?: (shortcut: DateShortcut) => ShortcutDescriptor;
  onChoose: (index: number) => void;
  onPreview: (shortcut?: DateShortcut) => void;
}
export function DateShortcuts({
  shortcuts,
  disabled,
  describe,
  onChoose,
  onPreview,
}: ShortcutProps) {
  const { t } = useI18n(dateDefaults);
  return (
    <div
      className="mp-date-range-quick-panel"
      role="group"
      aria-label={t("dateQuick.open")}
    >
      {shortcuts.map((shortcut, i) => {
        const Label = shortcut.label;
        const state = describe
          ? describe(shortcut)
          : { disabled: Boolean(disabled?.(shortcut)) };
        const isSelected = Boolean(state.selected);
        return (
          <button
            key={i}
            type="button"
            className={[
              "mp-date-range-quick-panel__item",
              isSelected && "mp-date-range-quick-panel__item--selected",
            ]
              .filter(Boolean)
              .join(" ")}
            aria-pressed={isSelected}
            disabled={state.disabled}
            onClick={() => onChoose(i)}
            onMouseEnter={() => onPreview(shortcut)}
            onMouseLeave={() => onPreview()}
            onFocus={() => onPreview(shortcut)}
            onBlur={() => onPreview()}
          >
            <span className="mp-date-range-quick-panel__label">
              {typeof Label === "function" ? <Label /> : Label}
            </span>
            <span className="mp-date-range-quick-panel__meta" aria-hidden="true">
              {state.summary ? (
                <span className="mp-date-range-quick-panel__value">
                  {state.summary}
                </span>
              ) : null}
              <span className="mp-date-range-quick-panel__check">
                {isSelected ? <IconCheck /> : null}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
