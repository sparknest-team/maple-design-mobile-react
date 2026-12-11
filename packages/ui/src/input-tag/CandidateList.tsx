import { useLayoutEffect } from "../_utils/use-layout-effect";
import { revealOption } from "../select/reveal-option";
import { useRef, type ReactNode } from "react";
import { Empty } from "../empty";
import { Loading } from "../loading";
import type { CandidateNode, PositionedCandidate as TagCandidate } from "./tag-search";

interface CandidateListProps {
  id: string;
  inline?: boolean;
  groups: CandidateNode[];
  busy: boolean;
  active?: TagCandidate;
  scrollActive: boolean;
  onHighlight: (option: TagCandidate) => void;
  onSelect: (option: TagCandidate,event: Event) => void;
}
export function CandidateList({id,inline,groups,busy,active,scrollActive,onHighlight,onSelect}: CandidateListProps) {

  const viewport = useRef<HTMLDivElement>(null);
  const activeRow = useRef<HTMLLIElement>(null);
  useLayoutEffect(() => {
    if (!busy && scrollActive && viewport.current && activeRow.current) {
      revealOption(viewport.current, activeRow.current);
    }
  }, [busy, scrollActive, active?.position, active?.key]);
  function render(node: CandidateNode): ReactNode {
    if ("children" in node) {
      const title = id+"-"+node.path;
      return <li key={node.path} role="group" aria-labelledby={title} className="mp-select-group">
        <div id={title} role="presentation" className="mp-select-group-title">{node.label}</div>
        <ul role="presentation" className="mp-select-group-options">{node.children.map(render)}</ul>
      </li>;
    }
    const {option} = node;
    return <li key={node.path} ref={active === option ? activeRow : undefined} id={id+"-option-"+option.position} role="option" aria-selected={false}
      aria-disabled={option.disabled} data-active={active === option || undefined}
      className={["mp-select-option",active === option && "mp-select-option-active",option.disabled && "mp-select-option-disabled"].filter(Boolean).join(" ")}
      onMouseDown={event=>event.preventDefault()} onMouseEnter={()=>{if (!option.disabled) onHighlight(option);}}
      onClick={event=>{if (!option.disabled) onSelect(option,event.nativeEvent);}}>
      <span className="mp-select-option-content">{option.label}</span>
    </li>;
  }
  return <div className={inline ? "mp-select-dropdown mp-input-editor__candidates" : "mp-select-dropdown"}>
    {busy ? <Loading className="mp-select-dropdown-loading"/> : groups.length === 0 &&
      <div className="mp-select-dropdown-empty">{<Empty/>}</div>}
    <div ref={viewport} className="mp-select-dropdown-list-wrapper" hidden={busy || groups.length === 0}>
    <ul id={id} role="listbox" hidden={busy || groups.length === 0} aria-busy={busy || undefined}
      className="mp-select-dropdown-list">{!busy && groups.map(render)}</ul>
    </div>
  </div>;
}
