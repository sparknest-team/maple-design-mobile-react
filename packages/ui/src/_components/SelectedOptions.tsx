"use client";
import { useId, useState, type MouseEvent, type ReactNode } from "react";
import { IconTrashCan } from "@maple-design/icons-react/icon-trash-can";
import { createPortal } from "react-dom";
import { Button } from "../button";
import { fieldDefaults } from "../locale/defaults/field";
import { useI18n } from "../locale/runtime";
import { Popup, type PopupProps } from "../popup";

interface SelectedItem {
  id?: string;
  key: string;
  label: string;
  closable?: boolean;
}

interface SelectedOptionsProps<Item extends SelectedItem> {
  items: readonly Item[];
  footer: HTMLDivElement | null;
  popupClassName: string;
  popupContainer?: PopupProps["popupContainer"];
  limit?: number;
  pending: boolean;
  busy: boolean;
  error: string;
  renderLabel?: (item: Item) => ReactNode;
  onRemove(item: Item, event: MouseEvent<HTMLButtonElement>): void;
  onClear?: (event: MouseEvent<HTMLButtonElement>) => void;
  onConfirm?: (event: MouseEvent<HTMLButtonElement>) => void;
}

export function SelectedOptions<Item extends SelectedItem>({
  items, footer, popupClassName, popupContainer, limit, pending, busy, error, renderLabel, onRemove, onClear, onConfirm,
}: SelectedOptionsProps<Item>) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const { t } = useI18n(fieldDefaults);
  const count = (t("fieldPresentation.selectionCount") ?? "{count}").replace("{count}", String(items.length)) +
    (limit ? ` / ${limit}` : "");
  return <>
    {footer && createPortal(<Button htmlType="button" variant="text" size="sm" className="mp-selected-options__toggle"
      aria-haspopup="dialog" aria-expanded={open} aria-controls={open ? id : undefined}
      disabled={pending} onClick={() => setOpen(true)}><span role="status">{count}</span></Button>, footer)}
    {open && <Popup open id={id} className={popupClassName} placement="bottom" safeAreaInsetBottom popupContainer={popupContainer}
      aria-label={count} aria-busy={pending || busy || undefined} overlayClosable={!pending} escToClose={!pending}
      swipeToClose={!pending} onOpenChange={setOpen}>
      <section className="mp-selected-options__panel">
        <header className="mp-field-presentation__toolbar">
          <span role="heading" aria-level={2}>{count}</span>
          <button type="button" className="mp-field-presentation__close" aria-label={t("fieldPresentation.close")}
            disabled={pending} onClick={() => setOpen(false)}>×</button>
        </header>
        <ul className="mp-selected-options__details" aria-label={count}>
          {items.map(item => <li className="mp-selected-options__item" key={item.id ?? item.key}>
            <span className="mp-selected-options__label">{renderLabel?.(item) ?? item.label}</span>
            <button type="button" className="mp-selected-options__remove" disabled={pending || busy || item.closable === false}
              aria-label={t("fieldPresentation.selectionRemove") + " " + item.label} onClick={event => onRemove(item, event)}>×</button>
          </li>)}
          {!items.length && <li className="mp-selected-options__empty">{t("fieldPresentation.selectionEmpty")}</li>}
        </ul>
        {error && <div role="alert">{error}</div>}
        <footer className="mp-field-presentation__footer">
          {onClear && <Button htmlType="button" className="mp-field-presentation__clear" variant="text"
            aria-label={t("common.clear")} title={t("common.clear")} icon={<IconTrashCan aria-hidden="true" />}
            disabled={pending || busy} onClick={onClear} />}
          {onConfirm && <Button htmlType="button" status="primary" variant="default" loading={pending}
            disabled={pending || busy} onMouseDown={event => event.preventDefault()} onClick={onConfirm}>{t("pickerConfirmButtonText")}</Button>}
        </footer>
      </section>
    </Popup>}
  </>;
}
