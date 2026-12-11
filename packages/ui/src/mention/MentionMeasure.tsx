import { useLayoutEffect } from "../_utils/use-layout-effect";
import { useRef,type RefObject } from "react";
import type { TriggerInstance } from "../trigger";

interface MeasureProps {
  field:RefObject<HTMLInputElement|HTMLTextAreaElement|null>;
  trigger:RefObject<TriggerInstance|null>;
  marker:(node:HTMLSpanElement|null)=>void;
  text:string;
  start:number;
  prefix:string;
}

export function MentionMeasure({field,trigger,marker,text,start,prefix}:MeasureProps) {
  const mirror=useRef<HTMLDivElement>(null);
  useLayoutEffect(()=>{
    const input=field.current,copy=mirror.current,root=copy?.parentElement,view=input?.ownerDocument.defaultView;
    if (!input || !copy || !root || !view) return;
    function scroll() {
      if (!input || !copy) return;
      copy.scrollTop=input.scrollTop;
      copy.scrollLeft=input.scrollLeft;
      trigger.current?.resize();
    }
    function measure() {
      if (!input || !copy || !root || !view) return;
      const box=input.getBoundingClientRect(),parent=root.getBoundingClientRect(),css=view.getComputedStyle(input);
      Object.assign(copy.style,{position:"absolute",visibility:"hidden",pointerEvents:"none",overflow:"hidden",
        left:box.left-parent.left+input.clientLeft+"px",top:box.top-parent.top+input.clientTop+"px",
        width:input.clientWidth+"px",height:input.clientHeight+"px",boxSizing:"border-box",padding:css.padding,
        font:css.font,lineHeight:css.lineHeight,letterSpacing:css.letterSpacing,textAlign:css.textAlign,direction:css.direction,
        textIndent:css.textIndent,textTransform:css.textTransform,wordSpacing:css.wordSpacing,tabSize:css.tabSize,
        whiteSpace:css.whiteSpace,overflowWrap:css.overflowWrap,wordBreak:css.wordBreak});
      scroll();
    }
    measure();
    const observer=view.ResizeObserver && new view.ResizeObserver(measure);
    observer?.observe(input);observer?.observe(root);
    input.addEventListener("scroll",scroll);view.addEventListener("resize",measure);
    return ()=>{observer?.disconnect();input.removeEventListener("scroll",scroll);view.removeEventListener("resize",measure);};
  },[field,trigger,text,start,prefix]);
  return <div aria-hidden="true" ref={mirror} className="mp-mention-measure">
    {text.slice(0,start)}<span ref={marker}>{prefix}</span>{text.slice(start+prefix.length)}
  </div>;
}
