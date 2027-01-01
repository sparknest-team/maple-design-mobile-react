"use client";
import type { ReactNode } from "react";
import { Button } from "../button";
import { dateDefaults } from "../locale/defaults/date";
import { useI18n } from "../locale/runtime";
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
}
export function DatePanelModeSwitch({
  showQuick,
  quickOpen,
  quickDisabled,
  customDisabled,
  endpointMode,
  activeEndpoint,
  locked,
  onSelectQuick,
  onSelectCustom,
  onSelectEndpoint,
}: {
  showQuick?: boolean;
  quickOpen?: boolean;
  quickDisabled?: boolean;
  customDisabled?: boolean;
  endpointMode?: boolean;
  activeEndpoint?: 0 | 1;
  locked?: readonly boolean[];
  onSelectQuick?: () => void;
  onSelectCustom?: () => void;
  onSelectEndpoint?: (index: 0 | 1) => void;
}) {
  const { t } = useI18n(dateDefaults);
  const quickLabel = t("dateQuick.tab") || "快捷";
  const customLabel = t("dateQuick.custom") || "自定义";
  const startLabel = t("fieldPresentation.rangeStart") || "开始";
  const endLabel = t("fieldPresentation.rangeEnd") || "结束";
  return (
    <div className="mp-date-panel__mode-switch" role="group">
      {showQuick && (
        <button
          type="button"
          className="mp-date-panel__mode-button mp-date-panel__mode-button--quick"
          data-mode="quick"
          aria-pressed={Boolean(quickOpen)}
          disabled={quickDisabled}
          onClick={onSelectQuick}
        >
          {quickLabel}
        </button>
      )}
      {endpointMode ? (
        <>
          <button
            type="button"
            className="mp-date-panel__mode-button mp-date-panel__endpoint-tab"
            data-mode="start"
            data-range-endpoint="0"
            aria-pressed={!quickOpen && activeEndpoint === 0}
            disabled={Boolean(locked?.[0])}
            onClick={() => onSelectEndpoint?.(0)}
          >
            {startLabel}
          </button>
          <button
            type="button"
            className="mp-date-panel__mode-button mp-date-panel__endpoint-tab"
            data-mode="end"
            data-range-endpoint="1"
            aria-pressed={!quickOpen && activeEndpoint === 1}
            disabled={Boolean(locked?.[1])}
            onClick={() => onSelectEndpoint?.(1)}
          >
            {endLabel}
          </button>
        </>
      ) : (
        <button
          type="button"
          className="mp-date-panel__mode-button mp-date-panel__mode-button--custom"
          data-mode="custom"
          aria-pressed={!quickOpen}
          disabled={customDisabled}
          onClick={onSelectCustom}
        >
          {customLabel}
        </button>
      )}
    </div>
  );
}
export function DatePanelActions(props: ActionProps) {
  const { t } = useI18n(dateDefaults);
  if (!props.showNow && !props.showConfirm && !props.children) return null;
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
