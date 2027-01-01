"use client";
import { useRef, useState, type MutableRefObject, type ReactNode } from "react";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { createNamespace, type ComponentSize } from "@maple-design/shared-react";
import { Input } from "../input/Input";
import { paginationDefaults } from "../locale/defaults/pagination";
import { useI18n } from "../locale/runtime";

const { n } = createNamespace("pagination");
interface PageJumperProps {
  current: number;
  draftCacheRef: MutableRefObject<{ page: number; text: string | undefined }>;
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
  draftCacheRef,
  pages,
  size,
  disabled,
  simple,
  prepend,
  append,
  onChange,
}: PageJumperProps) {
  const { t } = useI18n(paginationDefaults);
  const [draft, setDraft] = useState<string | undefined>(undefined);
  const pendingDraft = useRef<string | undefined>(draft);
  useLayoutEffect(() => {
    if (draftCacheRef.current.page === current && draftCacheRef.current.text !== undefined) {
      pendingDraft.current = draftCacheRef.current.text;
      setDraft(draftCacheRef.current.text);
    }
    // Restore cached draft once on mount when returning from a jumper-less layout.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const [draftPage, setDraftPage] = useState(current);
  if (draftPage !== current) {
    setDraftPage(current);
    setDraft(undefined);
  }
  useLayoutEffect(() => {
    pendingDraft.current = draft;
  }, [draft]);
  function commit() {
    const value = pendingDraft.current;
    if (disabled || !pages || value === undefined) return;
    pendingDraft.current = undefined;
    draftCacheRef.current = { page: current, text: undefined };
    setDraft(undefined);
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
          draftCacheRef.current = { page: current, text: next };
          setDraft(next);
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
