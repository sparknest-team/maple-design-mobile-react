import { cleanup, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { Timeline, TimelineItem } from "../index";
afterEach(cleanup);

it("preserves keyed nodes through reverse, updates the end connector and keeps physical sides in RTL", () => {
  const events = <><Timeline.Item key="a">A</Timeline.Item><><TimelineItem key="b" contentPlacement="left">B</TimelineItem></></>;
  const view = render(<Timeline dir="rtl" mode="alternate">{events}</Timeline>);
  const [first,second] = screen.getAllByRole("listitem");
  expect(first.className).toContain("vertical-left");
  expect(second.className).toContain("vertical-right");
  expect(second.className).toContain("item-last");
  view.rerender(<Timeline dir="rtl" mode="alternate" orientation="horizontal" reverse>{events}</Timeline>);
  expect(screen.getAllByRole("listitem")[0]).toBe(first);
  expect(first.className).toContain("item-last");
  expect(second.className).not.toContain("item-last");
  expect(second.className).toContain("horizontal-top");
});

it("adds a pending item without timeline data and switches between custom and default content", () => {
  const view = render(<Timeline pending="Waiting" dot={<b>Marker</b>}/>);
  expect(screen.getByRole("listitem").textContent).toContain("Waiting");
  expect(screen.getByText("Marker")).toBeTruthy();
  view.rerender(<Timeline pending="Waiting" pendingContent={<strong>Approval</strong>}><TimelineItem>Submitted</TimelineItem></Timeline>);
  expect(screen.getAllByRole("listitem")).toHaveLength(2);
  expect(screen.queryByText("Waiting")).toBeNull();
  expect(screen.getByText("Approval")).toBeTruthy();
  view.rerender(<Timeline/>);
  expect(screen.queryAllByRole("listitem")).toHaveLength(0);
});

it("renders a relative label, hollow dot and horizontal dotted connector", () => {
  render(<Timeline orientation="horizontal" labelPosition="relative"><Timeline.Item label={<time>12:00</time>}
    dotType="hollow" dotColor="red" lineColor="blue" lineType="dotted">Released</Timeline.Item></Timeline>);
  const item = screen.getByRole("listitem");
  expect(screen.getByText("12:00").parentElement?.parentElement).toBe(item);
  expect(item.querySelector<HTMLElement>('[class*="dot-hollow"]')?.style.borderColor).toBe("red");
  const line = item.querySelector<HTMLElement>('[class*="dot-line-is-horizontal"]')!;
  expect(line.style.borderTopStyle).toBe("dotted");
  expect(line.style.borderColor).toBe("blue");
});

it("tracks items rendered by custom components when their order changes", async () => {
  function Entries({names}: {names: string[]}) {
    return <section>{names.map(name => <Timeline.Item key={name}>{name}</Timeline.Item>)}</section>;
  }
  const view = render(<Timeline mode="alternate"><Entries names={["A","B"]}/><Timeline.Item>C</Timeline.Item></Timeline>);
  const [a,b,c] = screen.getAllByRole("listitem");
  expect(b.className).toContain("vertical-right");
  expect(c.className).toContain("item-last");
  view.rerender(<Timeline mode="alternate"><Entries names={["B","A"]}/><Timeline.Item>C</Timeline.Item></Timeline>);
  await waitFor(() => expect(a.className).toContain("vertical-right"));
  expect(b.className).toContain("vertical-left");
});

it("uses the default pending content and dots when conditional React children are absent", () => {
  const view = render(<Timeline pending={false} pendingContent={false} />);
  expect(screen.queryByRole("listitem")).toBeNull();
  view.rerender(
    <Timeline pending="Waiting" pendingContent={false} dot={false}>
      <Timeline.Item dot={false}>Submitted</Timeline.Item>
    </Timeline>,
  );
  const [submitted, waiting] = screen.getAllByRole("listitem");
  expect(submitted.querySelector('[class$="-dot-solid"]')).toBeTruthy();
  expect(waiting.querySelector('[class*="-loading"]')).toBeTruthy();
  expect(waiting.contains(screen.getByText("Waiting"))).toBe(true);
  view.rerender(<Timeline pendingContent={0} />);
  expect(screen.getByRole("listitem").contains(screen.getByText("0"))).toBe(true);
});
