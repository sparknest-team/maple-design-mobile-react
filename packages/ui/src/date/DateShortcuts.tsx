import { useI18n } from "../locale-provider/LocaleProvider";
import { Button } from "../button";
import type {
  DateShortcut,
} from "./use-date-panel-tools";
interface ShortcutProps {
  shortcuts: readonly DateShortcut[];
  disabled: (shortcut: DateShortcut) => boolean;
  onChoose: (index: number) => void;
  onPreview: (shortcut?: DateShortcut) => void;
}
export function DateShortcuts({
  shortcuts,
  disabled,
  onChoose,
  onPreview,
}: ShortcutProps) {
  const { t } = useI18n();
  return (
    <div className="mp-date-range-quick-panel" role="group" aria-label={t("dateQuick.open")}>
      {shortcuts.map((shortcut, i) => {
        const Label = shortcut.label;
        return (
          <Button
            key={i}
            variant="tonal"
            size="xs"
            className="mp-date-range-quick-panel__item"
            disabled={disabled(shortcut)}
            onClick={() => onChoose(i)}
            onMouseEnter={() => onPreview(shortcut)}
            onMouseLeave={() => onPreview()}
            onFocus={() => onPreview(shortcut)}
            onBlur={() => onPreview()}
          >
            {typeof Label === "function" ? <Label /> : Label}
          </Button>
        );
      })}
    </div>
  );
}
