import { fireEvent } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { bindDragTouch } from "../touch";

it("tracks the original finger across reordered touches and retires drag clicks after a frame", () => {
  const node = document.createElement("div");
  document.body.append(node);
  const frames: FrameRequestCallback[] = [];
  const raf = vi.spyOn(window,"requestAnimationFrame").mockImplementation(fn => frames.push(fn));
  const position = vi.fn(), transition = vi.fn();
  const finger = (identifier: number, clientX: number) => ({ identifier, clientX, clientY: 30 });
  const binding = bindDragTouch(node,{axis:"x", attraction:"x", local:false, position, transition, isPositioned:()=>false});
  try {
    fireEvent.touchStart(node,{touches:[finger(1,10)]});
    fireEvent.touchMove(node,{touches:[finger(2,600),finger(1,50)]});
    expect(position).toHaveBeenLastCalledWith({x:40,y:0},false);
    fireEvent.touchEnd(node,{touches:[finger(1,50)]});
    expect(frames).toHaveLength(0);
    fireEvent.touchEnd(node,{touches:[]});
    expect(position).toHaveBeenLastCalledWith({x:0,y:0},true);
    expect(binding.suppressClick()).toBe(true);
    fireEvent.touchStart(node,{touches:[finger(3,0)]});
    fireEvent.touchMove(node,{touches:[finger(3,100)]});
    frames[0](0);
    expect(binding.suppressClick()).toBe(true);
    fireEvent.touchCancel(node,{touches:[]});
    expect(binding.suppressClick()).toBe(false);
    expect(position).toHaveBeenLastCalledWith({x:100,y:0},false);
  } finally { binding.release(); node.remove(); raf.mockRestore(); }
});
