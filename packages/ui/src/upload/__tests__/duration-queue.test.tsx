import {act,cleanup,render} from "@testing-library/react";
import {afterEach,expect,it,vi} from "vitest";
import Upload,{type UploadFileItem} from "../index";
import * as media from "../utils/video-duration";

afterEach(()=>{cleanup();vi.restoreAllMocks();});
const base:UploadFileItem={uid:"video",name:"clip.mp4",status:"ready",percent:0};

it("cancels old metadata on same-uid replacement and ignores completions after removal",async()=>{
  const calls:{signal:AbortSignal;complete:(duration:number)=>void}[]=[];
  vi.spyOn(media,"readVideoDuration").mockImplementation((_file,signal)=>new Promise(complete=>calls.push({signal,complete})));
  const change=vi.fn();
  const first={...base,file:new File(["a"],"a.mp4")};
  const second={...base,file:new File(["b"],"b.mp4")};
  const view=render(<Upload value={[first]} onChange={change}/>);
  view.rerender(<Upload value={[second]} onChange={change}/>);
  expect(calls[0].signal.aborted).toBe(true);
  await act(async()=>calls[0].complete(30));
  expect(change).not.toHaveBeenCalled();
  view.rerender(<Upload value={[]} onChange={change}/>);
  await act(async()=>calls[1].complete(60));
  expect(calls[1].signal.aborted).toBe(true);
  expect(change).not.toHaveBeenCalled();
});

it("reads a local duration once, renders fractional seconds as minutes, and respects server metadata",async()=>{
  const read=vi.spyOn(media,"readVideoDuration").mockResolvedValue(65.9);
  const change=vi.fn();
  const view=render(<Upload defaultValue={[{...base,file:new File(["a"],"clip.mp4")}]} onChange={change}/>);
  expect(await view.findByText("01:05")).toBeTruthy();
  expect(change.mock.calls[0][1].duration).toBe(65.9);
  view.rerender(<Upload value={[{...base,url:"https://example.test/clip.mp4",duration:3601}]} onChange={change}/>);
  expect(view.getByText("1:00:01")).toBeTruthy();
  expect(read).toHaveBeenCalledOnce();
});
