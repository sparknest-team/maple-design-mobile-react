import {act,cleanup,renderHook} from "@testing-library/react";
import {afterEach,expect,it,vi} from "vitest";
import {useUploadQueue} from "../use-upload-queue";
import type {UploadFileItem} from "../interfaces";
afterEach(cleanup);
const make=(uid:string):UploadFileItem=>({uid,status:"ready",percent:0});

it("merges synchronous controlled mutations, then respects the owner's replacement",async()=>{
  const change=vi.fn();
  const a=make("a"),b=make("b");
  const {result,rerender}=renderHook(({value}:{value:UploadFileItem[]})=>useUploadQueue({value,onChange:change}),{initialProps:{value:[a]}});
  act(()=>{result.current.append([b]);result.current.patch("b",{status:"uploading"});});
  expect(change.mock.lastCall?.[0]).toEqual([a,{...b,status:"uploading"}]);
  expect(result.current.files).toEqual([a]);
  await act(async()=>{});
  expect(result.current.getFiles()).toEqual([a]);
  rerender({value:[b]});
  act(()=>result.current.remove(a));
  expect(change).toHaveBeenCalledTimes(2);
});

it("suppresses obsolete change notifications after a reentrant reset and keeps the default immutable",()=>{
  const original=[make("a")],change=vi.fn();
  const {result}=renderHook(()=>useUploadQueue({defaultValue:original,onChange:change,onValueChange:items=>{
    if(items.length)result.current.reset();
  }}));
  act(()=>result.current.patch("a",{status:"success",percent:100}));
  expect(change.mock.calls).toEqual([[[],undefined]]);
  expect(result.current.getFiles()).toEqual([]);
  expect(original).toEqual([make("a")]);
});

it("clears one status and keeps untouched items in order",()=>{
  const items=[make("a"),{...make("b"),status:"error" as const},make("c")],change=vi.fn();
  const {result}=renderHook(()=>useUploadQueue({defaultValue:items,onChange:change}));
  act(()=>result.current.clearByStatus("error"));
  expect(result.current.files).toEqual([items[0],items[2]]);
  expect(change.mock.lastCall?.[1]).toEqual({...items[1],status:"removed"});
});
