"use client";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { useRef,type RefObject } from "react";
import type { MentionSpan } from "./token-edit";

export function AtomicOverlay({spans,field}:{spans:readonly MentionSpan[];field:RefObject<HTMLInputElement|HTMLTextAreaElement|null>}) {
  const layer=useRef<HTMLDivElement>(null);
  useLayoutEffect(()=>{
    const input=field.current,overlay=layer.current,root=overlay?.parentElement;
    if (!input || !overlay || !root) return;
    const view=input.ownerDocument.defaultView;
    if (!view) return;
    function sync() {
      if (!input || !overlay || !root || !view) return;
      const rect=input.getBoundingClientRect(),parent=root.getBoundingClientRect();
      const css=view.getComputedStyle(input);
      Object.assign(overlay.style,{left:rect.left-parent.left+"px",top:rect.top-parent.top+"px",
        width:rect.width+"px",height:rect.height+"px",font:css.font,lineHeight:css.lineHeight,
        letterSpacing:css.letterSpacing,padding:css.padding,textAlign:css.textAlign,direction:css.direction,
        wordBreak:css.wordBreak,overflowWrap:css.overflowWrap,tabSize:css.tabSize,
        whiteSpace:input.tagName==="TEXTAREA" ? "pre-wrap" : "pre"});
      overlay.scrollLeft=input.scrollLeft;
      overlay.scrollTop=input.scrollTop;
    }
    sync();
    const observer=view.ResizeObserver && new view.ResizeObserver(sync);
    observer?.observe(root);observer?.observe(input);
    input.addEventListener("scroll",sync);
    view.addEventListener("resize",sync);
    return ()=>{observer?.disconnect();input.removeEventListener("scroll",sync);view.removeEventListener("resize",sync);};
  });
  return <div ref={layer} className="mp-mention-atomic-overlay" aria-hidden="true">
    {spans.map(span=>span.part.type==="mention" ? <span key={span.start} className="mp-mention-atomic-token">{span.text}</span> : span.text)}
  </div>;
}
