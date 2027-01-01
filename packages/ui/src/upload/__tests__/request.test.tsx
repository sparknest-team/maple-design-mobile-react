import {act,cleanup,fireEvent,render} from "@testing-library/react";
import {createRef} from "react";
import {afterEach,expect,it,vi} from "vitest";
import {Upload,type UploadFileItem,type UploadInstance} from "../index";
import {isAcceptedFile} from "../utils/accept";

afterEach(()=>{cleanup();vi.restoreAllMocks();});

it("matches accept rules by MIME family or case-insensitive extension",()=>{
  const raw=new File(["body"],"photo.JPG",{type:"image/jpeg"});
  expect(isAcceptedFile(raw," application/pdf, .jpg ")).toBe(true);
  expect(isAcceptedFile(raw,"image/*")).toBe(true);
  expect(isAcceptedFile(raw,".jpeg,application/pdf")).toBe(false);
});

it("keeps files in ready state when request is omitted, even with autoUpload enabled or manual submit()",async()=>{
  const ref=createRef<UploadInstance>();
  const view=render(<Upload ref={ref} resolveType="file"/>);
  const input=view.container.querySelector('input[type="file"]')!;
  await act(async()=>{
    fireEvent.change(input,{target:{files:[new File(["hello"],"local.txt",{type:"text/plain"})]}});
  });
  expect(ref.current!.getFiles()).toMatchObject([{name:"local.txt",status:"ready",percent:0}]);
  await act(async()=>{await ref.current!.submit();});
  expect(ref.current!.getFiles()).toMatchObject([{name:"local.txt",status:"ready",percent:0}]);
});

it("emits a one-time DEV console.warn when controlled value is passed without onChange on an interactive Upload",()=>{
  const warn=vi.spyOn(console,"warn").mockImplementation(()=>{});
  const items:UploadFileItem[]=[{uid:"1",name:"a.txt",status:"ready",percent:0}];
  const view=render(<Upload value={items}/>);
  expect(warn).toHaveBeenCalledTimes(1);
  expect(warn.mock.calls[0]?.[0]).toContain("[Upload]");
  view.rerender(<Upload value={[...items]}/>);
  expect(warn).toHaveBeenCalledTimes(1);

  warn.mockClear();
  render(<Upload value={items} readOnly/>);
  render(<Upload value={items} disabled/>);
  render(<Upload value={items} readPretty/>);
  render(<Upload value={undefined}/>);
  expect(warn).not.toHaveBeenCalled();
});
