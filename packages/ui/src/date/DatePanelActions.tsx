"use client";
import type { ReactNode } from "react";
import { IconThunderbolt } from "@maple-design/icons-react/icon-thunderbolt";
import { Button } from "../button";
import { useI18n } from "../locale-provider/LocaleProvider";
export interface DateActionScope {
  confirm: () => void;
  disabled: boolean;
  selectNow: () => void;
  nowDisabled: boolean;
}
interface ActionProps {
  showNow: boolean;
  showConfirm: boolean;
  nowDisabled: boolean;
  canConfirm: boolean;
  onConfirm: () => void;
  onSelectNow: () => void;
  children?: (scope: DateActionScope) => ReactNode;
  showQuick?: boolean;
  quickOpen?: boolean;
  quickDisabled?: boolean;
  onToggleQuick?: () => void;
}
export function DateQuickButton({open, disabled, onClick}: {
  open?: boolean;
  disabled?: boolean;
  onClick?: () => void;
}) {
  const { t } = useI18n();
  return (
    <Button
      variant="text"
      status="primary"
      className="mp-date-panel-actions__quick"
      aria-label={t(open ? "dateQuick.back" : "dateQuick.open")}
      aria-pressed={Boolean(open)}
      disabled={disabled}
      onClick={onClick}
    >
      <IconThunderbolt size={20} aria-hidden="true" />
    </Button>
  );
}
export function DatePanelActions(props: ActionProps) {
  const { t } = useI18n();
  if (
    !props.showNow &&
    !props.showConfirm &&
    !props.children &&
    !props.showQuick
  )
    return null;
  return (
    <div className="mp-date-panel-actions">
      {props.children ? (
        props.children({
          confirm: props.onConfirm,
          disabled: !props.canConfirm,
          selectNow: props.onSelectNow,
          nowDisabled: props.nowDisabled,
        })
      ) : (
        <>
          {props.showQuick && (
            <DateQuickButton open={props.quickOpen} disabled={props.quickDisabled} onClick={props.onToggleQuick} />
          )}
          {props.showNow && (
            <Button
              variant="text"
              disabled={props.nowDisabled}
              onClick={props.onSelectNow}
            >
              {t("datePickerNowButtonText")}
            </Button>
          )}
          {props.showConfirm && (
            <Button
              status="primary"
              disabled={!props.canConfirm}
              onClick={props.onConfirm}
            >
              {t("pickerConfirmButtonText")}
            </Button>
          )}
        </>
      )}
    </div>
  );
}
