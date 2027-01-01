import type { ReactNode, SyntheticEvent } from "react";
import { IconTrashCan } from "@maple-design/icons-react/icon-trash-can";
import { Button } from "../../button";

export interface MapSheetPanelProps {
  title: string;
  closeLabel: string;
  clearLabel: string;
  confirmLabel: string;
  validationMessage?: string;
  commitPending: boolean;
  showClear: boolean;
  clearDisabled: boolean;
  confirmDisabled: boolean;
  onClose: () => void;
  onClear: (event: SyntheticEvent<HTMLButtonElement>) => void;
  onConfirm: () => void;
  children: ReactNode;
}

export function MapSheetPanel({
  title,
  closeLabel,
  clearLabel,
  confirmLabel,
  validationMessage,
  commitPending,
  showClear,
  clearDisabled,
  confirmDisabled,
  onClose,
  onClear,
  onConfirm,
  children,
}: MapSheetPanelProps) {
  return (
    <section
      className="mp-field-presentation__panel"
      role="dialog"
      aria-label={title}
      aria-busy={commitPending || undefined}
    >
      <header className="mp-field-presentation__toolbar" data-popup-swipe-handle="">
        <span role="heading" aria-level={2}>
          {title}
        </span>
        <button
          type="button"
          className="mp-field-presentation__close"
          aria-label={closeLabel}
          disabled={commitPending}
          onClick={onClose}
        >
          ×
        </button>
      </header>
      <div className="mp-field-presentation__body">{children}</div>
      {validationMessage ? (
        <p role="alert" className="mp-field-presentation__error">
          {validationMessage}
        </p>
      ) : null}
      <footer className="mp-field-presentation__footer">
        {showClear ? (
          <Button
            component="button"
            htmlType="button"
            variant="text"
            className="mp-field-presentation__clear"
            aria-label={clearLabel}
            title={clearLabel}
            icon={<IconTrashCan aria-hidden="true" />}
            disabled={clearDisabled}
            onClick={onClear}
          />
        ) : null}
        <Button
          component="button"
          htmlType="button"
          status="primary"
          variant="default"
          loading={commitPending}
          disabled={confirmDisabled}
          onMouseDown={event => event.preventDefault()}
          onClick={onConfirm}
        >
          {confirmLabel}
        </Button>
      </footer>
    </section>
  );
}
