import { act } from "react";
import { hydrateRoot, type Root } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { expect, it, vi } from "vitest";
import { InputTag } from "..";

it("hydrates the existing input and restores explicit busy state after loading", async () => {
  const element = (loading:boolean,busy?:boolean) => <InputTag aria-label="Cities" defaultValue={["Paris"]} loading={loading} aria-busy={busy}/>;
  const host = document.createElement("div");
  host.innerHTML = renderToString(element(false,false));
  document.body.appendChild(host);
  const input = host.querySelector("input")!;
  let root: Root | undefined;
  const recover = vi.fn();
  try {
    expect(input.getAttribute("aria-busy")).toBe("false");
    await act(()=>{root = hydrateRoot(host,element(false,false),{onRecoverableError:recover});});
    expect(host.querySelector("input")).toBe(input);
    await act(()=>root!.render(element(true,false)));
    expect(input.getAttribute("aria-busy")).toBe("true");
    await act(()=>root!.render(element(false,false)));
    expect(input.getAttribute("aria-busy")).toBe("false");
    await act(()=>root!.render(element(false)));
    expect(input.hasAttribute("aria-busy")).toBe(false);
    expect(recover).not.toHaveBeenCalled();
  } finally {
    await act(()=>root?.unmount());
    host.remove();
  }
});
