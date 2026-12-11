import { Activity } from "react";
import { afterEach, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import EnglishWorkflow from "../example/demos/InspectionTaskWorkflow.en-US";
import ChineseWorkflow from "../example/demos/InspectionTaskWorkflow.zh-CN";

afterEach(() => { cleanup(); vi.useRealTimers(); });

const cases = [
  {
    name: "English", Demo: EnglishWorkflow, form: "Inspection task", title: "Task name",
    required: "Enter a task name.", fill: "Fill with sample data", sample: "Inspect showroom equipment",
    review: "Confirm inspection task", failure: "Simulate the next save failing",
    confirm: "Confirm submission", retry: "Retry submission", failed: "Could not save. Your draft is still available.",
    success: "Task created", reset: "Reset workflow", empty: "No record has been submitted.",
    back: "Back to editing", continue: "Continue editing",
  },
  {
    name: "Chinese", Demo: ChineseWorkflow, form: "巡检任务", title: "任务名称",
    required: "请输入任务名称。", fill: "填入示例数据", sample: "巡检展厅设备",
    review: "确认巡检任务", failure: "模拟下次保存失败",
    confirm: "确认提交", retry: "重试提交", failed: "保存失败，草稿已保留。",
    success: "任务已创建", reset: "重置流程", empty: "还没有提交记录。",
    back: "返回编辑", continue: "继续编辑",
  },
] as const;

const button = (name: string) => screen.getByRole("button", {name});
const submit = async (name: string) => {
  await act(async () => { fireEvent.submit(screen.getByRole("form", {name})); });
};

it.each(cases)("validates and retries the $name inspection workflow", async ({ Demo, ...copy }) => {
  vi.useFakeTimers();
  const view = render(<Demo />);
  const records = () => view.container.querySelector("pre")!.textContent?.trim();

  fireEvent.change(screen.getByRole("textbox", {name:copy.title}), {target:{value:"   "}});
  await submit(copy.form);
  expect(screen.getByText(copy.required)).toBeTruthy();
  expect(records()).toBe(copy.empty);
  expect(screen.queryByRole("region", {name:copy.review})).toBeNull();

  fireEvent.click(button(copy.fill));
  expect(screen.getByRole<HTMLInputElement>("textbox", {name:copy.title}).value).toBe(copy.sample);
  await submit(copy.form);
  expect(screen.getByRole("heading", {name:copy.review})).toBeTruthy();
  fireEvent.click(button(copy.back));
  expect(screen.getByRole<HTMLInputElement>("textbox", {name:copy.title}).value).toBe(copy.sample);
  await submit(copy.form);

  fireEvent.click(screen.getByRole("checkbox", {name:copy.failure}));
  fireEvent.click(button(copy.confirm));
  await act(async () => { await vi.advanceTimersByTimeAsync(500); });
  expect(screen.getByText(copy.failed)).toBeTruthy();
  expect(records()).toBe(copy.empty);

  fireEvent.click(button(copy.retry));
  await act(async () => { await vi.advanceTimersByTimeAsync(500); });
  expect(screen.getByRole("heading", {name:copy.success})).toBeTruthy();
  expect(JSON.parse(records()!)).toEqual({title:copy.sample, department:"ops", priority:"urgent"});

  fireEvent.click(button(copy.continue));
  fireEvent.change(screen.getByRole("textbox", {name:copy.title}), {target:{value:"Revised draft"}});
  expect(JSON.parse(records()!).title).toBe(copy.sample);
  await submit(copy.form);
  fireEvent.click(button(copy.confirm));
  fireEvent.click(button(copy.reset));
  await act(async () => { await vi.advanceTimersByTimeAsync(500); });
  expect(records()).toBe(copy.empty);
  expect(screen.getByRole<HTMLInputElement>("textbox", {name:copy.title}).value).toBe("");
  expect(screen.queryByRole("heading", {name:copy.success})).toBeNull();
});


it("cancels a pending workflow save when the example is hidden", async () => {
  vi.useFakeTimers();
  const draw = (mode: "visible" | "hidden") => <Activity mode={mode}><EnglishWorkflow /></Activity>;
  const view = render(draw("visible"));
  fireEvent.click(button("Fill with sample data"));
  await submit("Inspection task");
  fireEvent.click(button("Confirm submission"));
  view.rerender(draw("hidden"));
  await act(async () => { await vi.advanceTimersByTimeAsync(500); });
  view.rerender(draw("visible"));

  expect(screen.getByRole("heading", {name:"Confirm inspection task"})).toBeTruthy();
  expect(view.container.querySelector("pre")?.textContent?.trim()).toBe("No record has been submitted.");
  fireEvent.click(button("Confirm submission"));
  await act(async () => { await vi.advanceTimersByTimeAsync(500); });
  expect(screen.getByRole("heading", {name:"Task created"})).toBeTruthy();
});
