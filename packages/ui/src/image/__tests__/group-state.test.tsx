import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { ImageThumbnail } from "../ImageThumbnail";
import {
  ImageGroupContext,
  useImageGroup,
  type ImageGroupOptions,
} from "../group-state";
afterEach(cleanup);
function Gallery({
  keys = [],
  ...options
}: ImageGroupOptions & { keys?: string[] }) {
  const group = useImageGroup(options);
  return (
    <ImageGroupContext.Provider value={group.context}>
      {keys.map((key) => (
        <ImageThumbnail key={key} src="same" alt={key} aria-label={key} />
      ))}
      <output>
        {[group.value, group.currentUrl, String(group.isOpen)].join("/")}
      </output>
      <button onClick={() => group.next()}>next</button>
      <button onClick={() => group.prev()}>prev</button>
      <button onClick={() => group.open(1)}>show</button>
    </ImageGroupContext.Provider>
  );
}
it("tracks duplicate URLs by thumbnail identity across keyed DOM reordering and removal", () => {
  const { rerender } = render(<Gallery keys={["a", "b", "c"]} />);
  fireEvent.click(screen.getByRole("button", { name: "b" }));
  expect(screen.getByRole("status").textContent).toBe("1/same/true");
  rerender(<Gallery keys={["b", "c", "a"]} />);
  expect(screen.getByRole("status").textContent).toBe("0/same/true");
  rerender(<Gallery keys={["c", "a"]} />);
  expect(screen.getByRole("status").textContent).toBe("0/same/true");
});
it("preserves controlled data selection and emits zero-based values, loop and open requests", () => {
  const change = vi.fn(),
    open = vi.fn();
  const { rerender } = render(
    <Gallery
      images={["a", "b"]}
      keys={["embedded"]}
      value={0}
      open={false}
      loop
      onChange={change}
      onOpenChange={open}
    />,
  );
  expect(screen.getByRole("img", { name: "embedded" })).toBeTruthy();
  fireEvent.click(screen.getByText("prev"));
  expect(change.mock.calls).toEqual([[1, 0]]);
  fireEvent.click(screen.getByText("show"));
  expect(open.mock.calls).toEqual([[true]]);
  expect(screen.getByRole("status").textContent).toBe("0/a/false");
  rerender(<Gallery images={["a", "b"]} value={1} open={true} />);
  expect(screen.getByRole("status").textContent).toBe("1/b/true");
});

it("follows a selected DOM node moved without a parent React render", async () => {
  const { container } = render(<Gallery keys={["a", "b", "c"]} />);
  const first = screen.getByRole("button", { name: "a" }).parentElement!
    .parentElement!;
  const selected = screen.getByRole("button", { name: "b" }).parentElement!
    .parentElement!;
  fireEvent.click(screen.getByRole("button", { name: "b" }));
  await act(async () => {
    container.insertBefore(selected, first);
    await Promise.resolve();
  });
  expect(screen.getByRole("status").textContent).toBe("0/same/true");
});
