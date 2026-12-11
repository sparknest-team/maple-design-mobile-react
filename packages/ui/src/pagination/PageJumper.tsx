"use client";
import { useRef, type ReactNode } from "react";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { createNamespace, type ComponentSize } from "@maple-design/shared-react";
import { Input } from "../input/Input";
import { useI18n } from "../locale-provider/LocaleProvider";

const { n } = createNamespace("pagination");
interface PageJumperProps {
  current: number;
  draft: string | undefined;
  onDraftChange: (value: string | undefined) => void;
  pages: number;
  size?: ComponentSize;
  disabled?: boolean;
  simple?: boolean;
  prepend?: ReactNode;
  append?: ReactNode;
  onChange: (page: number) => void;
}

export function PageJumper({
  current,
  draft,
  onDraftChange,
  pages,
  size,
  disabled,
  simple,
  prepend,
  append,
  onChange,
}: PageJumperProps) {
  const { t } = useI18n();
  const pendingDraft = useRef(draft);
  useLayoutEffect(() => { pendingDraft.current = draft; }, [draft]);
  function commit() {
    const value = pendingDraft.current;
    if (disabled || !pages || value === undefined) return;
    pendingDraft.current = undefined;
    onDraftChange(undefined);
    const raw = value.trim();
    if (!/^\d+$/.test(raw) || !Number.isFinite(Number(raw))) return;
    onChange(Number(raw));
  }
  return (
    <span
      className={[n("jumper"), simple && n("jumper--simple")]
        .filter(Boolean)
        .join(" ")}
    >
      {!simple && (
        <span className={n("jumper-prepend")}>
          {prepend ?? t("paginationJump")}
        </span>
      )}
      <Input
        className={n("input")}
        editMode="direct"
        variant="standard"
        size={size}
        disabled={disabled || !pages}
        clearable={false}
        hint={false}
        inputMode="numeric"
        aria-label={t("paginationJump")}
        value={draft ?? String(current)}
        onChange={(value) => {
          const next = value ?? "";
          pendingDraft.current = next;
          onDraftChange(next);
        }}
        onPressEnter={(event) => {
          event.preventDefault();
          commit();
        }}
        onBlur={commit}
      />
      {append != null && <span className={n("jumper-append")}>{append}</span>}
      {simple && <span className={n("page-count")}>/ {pages}</span>}
    </span>
  );
}
