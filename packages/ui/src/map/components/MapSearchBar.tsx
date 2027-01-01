import type { FocusEvent, KeyboardEvent, RefObject } from "react";
import { IconSearch } from "@maple-design/icons-react";
import { Input } from "../../input";
import type { MapSuggestion } from "../types";

export interface MapSearchBarProps {
  n: (suffix?: string) => string;
  classes: (...items: Array<string | false | null | undefined | [unknown, string]>) => string;
  rootRef: RefObject<HTMLDivElement | null>;
  query: string;
  placeholder: string;
  emptyText: string;
  disabled: boolean;
  loading: boolean;
  dropdownOpen: boolean;
  searchExecuted: boolean;
  suggestions: MapSuggestion[];
  activeIndex: number;
  onInput: (val: string | null) => void;
  onFocus: () => void;
  onClose: () => void;
  onHover: (idx: number) => void;
  onSelect: (item: MapSuggestion) => void;
}

export function MapSearchBar({
  n,
  classes,
  rootRef,
  query,
  placeholder,
  emptyText,
  disabled,
  loading,
  dropdownOpen,
  searchExecuted,
  suggestions,
  activeIndex,
  onInput,
  onFocus,
  onClose,
  onHover,
  onSelect,
}: MapSearchBarProps) {
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.nativeEvent.isComposing) return;
    if (event.key === "Escape") {
      if (dropdownOpen) {
        event.preventDefault();
        event.stopPropagation();
        onClose();
      }
      return;
    }
    if (!dropdownOpen || suggestions.length === 0) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      onHover((activeIndex + 1) % suggestions.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      onHover(activeIndex <= 0 ? suggestions.length - 1 : activeIndex - 1);
    } else if (event.key === "Enter") {
      const target = suggestions[activeIndex >= 0 ? activeIndex : 0];
      if (target) {
        event.preventDefault();
        onSelect(target);
      }
    }
  };

  return (
    <div
      ref={rootRef}
      className={n("search")}
      onKeyDown={handleKeyDown}
      onBlur={(event: FocusEvent<HTMLDivElement>) => {
        const next = event.relatedTarget as Node | null;
        if (next && rootRef.current?.contains(next)) return;
        onClose();
      }}
    >
      <Input
        className={n("search-input")}
        value={query}
        clearable
        loading={loading}
        disabled={disabled}
        placeholder={placeholder}
        prefix={<IconSearch aria-hidden="true" />}
        onChange={onInput}
        onFocus={onFocus}
      />
      {dropdownOpen && suggestions.length > 0 ? (
        <div className={n("search-dropdown")} role="listbox">
          {suggestions.map((item, index) => (
            <div
              key={`${item.name ?? ""}-${item.longitude ?? index}-${item.latitude ?? index}`}
              role="option"
              aria-selected={activeIndex === index}
              tabIndex={0}
              className={classes(n("search-item"), [activeIndex === index, n("search-item--selected")])}
              onMouseDown={e => e.preventDefault()}
              onMouseEnter={() => onHover(index)}
              onClick={() => onSelect(item)}
              onKeyDown={e => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  e.stopPropagation();
                  onSelect(item);
                }
              }}
            >
              <div className={n("search-item-name")}>{item.name || item.address}</div>
              {item.address ? <div className={n("search-item-address")}>{item.address}</div> : null}
            </div>
          ))}
        </div>
      ) : dropdownOpen && searchExecuted && !loading ? (
        <div className={n("search-empty")}>{emptyText}</div>
      ) : null}
    </div>
  );
}
