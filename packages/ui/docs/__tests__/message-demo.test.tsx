import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import EnglishDemo from "../../src/message/example/demos/MessageAppearance.en-US";
import ChineseDemo from "../../src/message/example/demos/MessageAppearance.zh-CN";

afterEach(cleanup);

it.each([
  { Demo: ChineseDemo, show: "显示消息", preview: "消息预览", close: "关闭消息" },
  { Demo: EnglishDemo, show: "Show message", preview: "Message preview", close: "Dismiss message" },
])("updates a single service message from the $show example", async ({ Demo, show, preview, close }) => {
  render(<Demo />);
  const showButton = screen.getByRole("button", { name: show });
  fireEvent.click(screen.getByRole("radio", { name: "tonal" }));
  fireEvent.click(screen.getByRole("radio", { name: "warning" }));
  fireEvent.click(showButton);
  const alert = await screen.findByRole("alert");
  expect(alert.textContent).toContain(preview);
  expect(alert.classList.contains("mp-message--variant-tonal")).toBe(true);
  expect(alert.classList.contains("mp-message__wrapper-warning")).toBe(true);

  fireEvent.click(screen.getByRole("radio", { name: "success" }));
  fireEvent.click(showButton);
  expect(screen.getAllByRole("alert")).toEqual([alert]);
  expect(alert.classList.contains("mp-message__wrapper-success")).toBe(true);
  expect(alert.classList.contains("mp-message__wrapper-warning")).toBe(false);
  fireEvent.click(screen.getByRole("button", { name: close }));
});
