import { expect, it, vi } from "vitest";
import { constrain, isDragBoundary, measureDrag } from "../geometry";

it("measures from the local scrolling padding box and pins oversize items to the minimum", () => {
  const parent = document.createElement("section"), node = document.createElement("div");
  Object.defineProperties(parent, {clientWidth:{value:300}, clientHeight:{value:120}, clientLeft:{value:3}, clientTop:{value:2}});
  parent.scrollLeft = 25; parent.scrollTop = 10;
  vi.spyOn(parent,"getBoundingClientRect").mockReturnValue(new DOMRect(100,40,310,124));
  Object.defineProperty(node,"offsetParent",{value:parent});
  vi.spyOn(node,"getBoundingClientRect").mockReturnValue(new DOMRect(130,50,60,150));
  const box = measureDrag(node,true,{left:"10px",right:"2e1px",top:5});
  expect(box).toEqual({x:52,y:18,minX:10,minY:5,maxX:220,maxY:5});
  expect(constrain({x:400,y:90},box)).toEqual({x:220,y:5});
  expect(constrain({x:115,y:5},box,"x")).toEqual({x:10,y:5});
  expect(constrain({x:116,y:5},box,"xy")).toEqual({x:220,y:5});
});
it("uses the element's own viewport and root font and rejects invalid lengths", () => {
  const frame = document.createElement("iframe");
  document.body.append(frame);
  try {
    const view = frame.contentWindow!, doc = frame.contentDocument!;
    Object.defineProperties(view,{innerWidth:{value:320},innerHeight:{value:500}});
    doc.documentElement.style.fontSize = "20px";
    const node = doc.createElement("div");
    expect(measureDrag(node,false,{left:"1.5rem",right:"10VW",top:"5vmin",bottom:"2vmax"}))
      .toMatchObject({minX:30,maxX:288,minY:16,maxY:490});
    expect(isDragBoundary({left:"calc(1px)"})).toBe(false);
    expect(isDragBoundary({bottom:"1e999px"})).toBe(false);
    expect(isDragBoundary({right:"-.5vh"})).toBe(true);
    expect(measureDrag(node,false,{left:Infinity,bottom:"nope"})).toMatchObject({minX:0,maxY:500});
  } finally { frame.remove(); }
});
