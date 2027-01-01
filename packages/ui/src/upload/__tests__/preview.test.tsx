import {act,cleanup,fireEvent,render} from "@testing-library/react";
import {createRef} from "react";
import {afterEach,expect,it,vi} from "vitest";
import Upload,{type UploadFileItem,type UploadInstance} from "../index";
afterEach(()=>{cleanup();vi.unstubAllGlobals();});
const video:UploadFileItem={uid:"v",name:"clip.mp4",url:"/clip.mp4",status:"success",percent:100};
const image:UploadFileItem={uid:"i",name:"photo.png",url:"/photo.png",type:"image/png",status:"success",percent:100};

it("emits a cancelable preview in readonly mode and opens a video outside the current list",()=>{
  const ref=createRef<UploadInstance>(),onPreview=vi.fn();
  const view=render(<Upload readOnly ref={ref} onPreview={onPreview}/>);
  onPreview.mockImplementationOnce((_file,event)=>event.preventDefault());
  act(()=>ref.current!.preview(video));
  expect(document.querySelector("video")).toBeNull();
  act(()=>ref.current!.preview(video));
  expect(document.querySelector("video")?.getAttribute("src")).toBe("/clip.mp4");
  act(()=>ref.current!.closePreview());
  expect(document.querySelector("video")).toBeNull();
  view.rerender(<Upload disabled ref={ref} onPreview={onPreview}/>);
  act(()=>ref.current!.preview(image));
  expect(onPreview).toHaveBeenCalledTimes(2);
});

it("keeps the newer preview when a handler opens another file or resets the upload",()=>{
  const ref=createRef<UploadInstance>();
  const view=render(<Upload ref={ref} onPreview={file=>{if(file===image)ref.current!.preview(video);}}/>);
  act(()=>ref.current!.preview(image));
  expect(document.querySelector("video")?.getAttribute("src")).toBe(video.url);
  act(()=>ref.current!.closePreview());
  view.rerender(<Upload defaultValue={[video]} ref={ref} onPreview={()=>ref.current!.reset()}/>);
  act(()=>ref.current!.preview(video));
  expect(document.querySelector("video")).toBeNull();
});

it("shows a thumbnail only for images and keeps video duration in the picture card",()=>{
  const doc={...image,uid:"d",url:"/invoice.pdf",type:"application/pdf",name:"invoice.pdf"};
  const view=render(<Upload listType="picture-card" imageFit="contain" defaultValue={[doc,image,{...video,duration:65}]}/>);
  const thumbs=view.container.querySelectorAll(".mp-upload__thumb");
  expect(thumbs[0].querySelector("img")).toBeNull();
  expect(thumbs[1].querySelector("img")?.style.objectFit).toBe("contain");
  expect(thumbs[2].textContent).toContain("01:05");
  fireEvent.click(thumbs[2]);
  expect(document.querySelector("video")?.controls).toBe(true);
});

it("holds a local image URL after removal until its gallery closes",async()=>{
  const revoke=vi.fn();
  vi.stubGlobal("URL",class extends URL {static createObjectURL(){return "blob:photo";}static revokeObjectURL=revoke;});
  const ref=createRef<UploadInstance>();
  const view=render(<Upload listType="picture" ref={ref}/>);
  fireEvent.change(view.container.querySelector("input")!,{target:{files:[new File(["a"],"a.png",{type:"image/png"})]}});
  await view.findByText("a.png");
  const item=ref.current!.getFiles()[0];
  act(()=>ref.current!.preview(item));
  await act(()=>ref.current!.remove(item));
  expect(revoke).not.toHaveBeenCalled();
  act(()=>ref.current!.closePreview());
  expect(revoke).toHaveBeenCalledExactlyOnceWith("blob:photo");
});

it("prefers the original file URL in preview while displaying thumbnailUrl in the list and falling back to thumbnailUrl when url is omitted", () => {
  const ref=createRef<UploadInstance>();
  const file={...image, thumbnailUrl:"/small.png"};
  const thumbOnly={...image, uid:"thumb-only", url:undefined, thumbnailUrl:"/small-only.png"};
  const view=render(<Upload listType="picture" ref={ref} value={[]}/>);
  const source=()=>document.querySelector("[data-image-preview-image]")?.getAttribute("src");
  act(()=>ref.current!.preview(file));
  expect(source()).toBe(image.url);
  act(()=>ref.current!.closePreview());
  view.rerender(<Upload listType="picture" ref={ref} value={[file]}/>);
  expect(view.container.querySelector(".mp-upload__thumb img")?.getAttribute("src")).toBe(file.thumbnailUrl);
  act(()=>ref.current!.preview(file));
  expect(source()).toBe(image.url);
  act(()=>ref.current!.closePreview());
  view.rerender(<Upload listType="picture" ref={ref} value={[thumbOnly]}/>);
  act(()=>ref.current!.preview(thumbOnly));
  expect(source()).toBe(thumbOnly.thumbnailUrl);
});

it.each([false,true])("releases replaced local URLs for a retained UID (preview open: %s)",async open=>{
  const revoke=vi.fn();
  vi.stubGlobal("URL",class extends URL {static createObjectURL(){return "blob:receipt";}static revokeObjectURL=revoke;});
  const ref=createRef<UploadInstance>();
  const view=render(<Upload ref={ref} autoUpload={false}/>);
  fireEvent.change(view.container.querySelector("input")!,{target:{files:[new File(["x"],"photo.png",{type:"image/png"})]}});
  await view.findByText("photo.png");
  const local=ref.current!.getFiles()[0];
  if(open)act(()=>ref.current!.preview(local));
  view.rerender(<Upload ref={ref} value={[{...local,url:"/full.png"}]}/>);
  expect(revoke).not.toHaveBeenCalled();
  view.rerender(<Upload ref={ref} value={[{...local,url:"/full.png",thumbnailUrl:"/small.png"}]}/>);
  expect(revoke).toHaveBeenCalledTimes(open ? 0 : 1);
  if(open)act(()=>ref.current!.closePreview());
  expect(revoke).toHaveBeenCalledExactlyOnceWith("blob:receipt");
  view.unmount();
  expect(revoke).toHaveBeenCalledTimes(1);
});

it("replaces an active preview only after a new preview request is accepted",()=>{
  const ref=createRef<UploadInstance>();
  const onPreview=vi.fn();
  render(<Upload ref={ref} onPreview={onPreview}/>);
  act(()=>ref.current!.preview(image));
  onPreview.mockImplementationOnce((_file,event)=>event.preventDefault());
  const pending={...image,url:undefined};
  act(()=>ref.current!.preview(pending));
  expect(document.querySelector("[data-image-preview-image]")).toBeTruthy();
  act(()=>ref.current!.preview(pending));
  expect(document.querySelector("[data-image-preview-image]")).toBeNull();
  act(()=>ref.current!.preview({...video,url:undefined,type:"video/mp4"}));
  expect(document.querySelector("video")?.controls).toBe(true);
  expect(document.querySelector("video")?.hasAttribute("src")).toBe(false);
});

it("opens the requested image when the upload list contains other previews", () => {
  const ref = createRef<UploadInstance>();
  const inferred: UploadFileItem = {...image, uid:"inferred", name:"inferred.png", url:"/inferred.png?download=1", type:undefined};
  const detached: UploadFileItem = {...image, uid:"detached", url:"/detached.png", thumbnailUrl:"/detached-small.png"};
  render(<Upload ref={ref} defaultValue={[image, inferred]} />);
  const source = () => document.querySelector("[data-image-preview-image]")?.getAttribute("src");

  act(() => ref.current!.preview(inferred));
  expect(document.querySelector('[class$="image-preview__indicator"]')?.textContent).toBe("2 / 2");
  expect(document.querySelector('[data-image-preview-image][src="/inferred.png?download=1"]')).not.toBeNull();
  act(() => ref.current!.closePreview());
  act(() => ref.current!.preview(detached));
  expect(source()).toBe(detached.url);
});
