import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Form } from "../index";
import { validateItem } from "../rules";

afterEach(cleanup);

function deferredMessage() {
  let resolve!: (message: string) => void;
  const promise = new Promise<string>(done => { resolve = done; });
  return { promise, resolve };
}

it("returns each validation result while publishing only the latest error", async () => {
  const { result } = renderHook(Form.useValidation);
  const slow = deferredMessage();
  const first = result.current.validate(() => slow.promise, "old");
  await act(async () => {
    expect(await result.current.validate(() => "New error", "new")).toBe(false);
    slow.resolve("Old error");
    expect(await first).toBe(false);
  });
  expect(result.current.errorMessage).toBe("New error");
  const next = deferredMessage();
  const pending = result.current.validate(() => next.promise, "");
  await act(async () => {
    result.current.resetValidation();
    next.resolve("Already reset");
    expect(await pending).toBe(false);
  });
  expect(result.current.errorMessage).toBe("");
});

it("passes the supplied API object and handles schema results in rule order", async () => {
  const { result } = renderHook(Form.useValidation);
  const api = { min: 3 };
  const first = vi.fn((text:string, options:typeof api) => text.length >= options.min || "Too short");
  const schema = {safeParseAsync: vi.fn(async () => ({success:false as const,error:{issues:[{message:"Schema error"}]}}))};
  await act(async () => {
    await result.current.validateWithTrigger(["blur"], "change", [first,schema], "a", api);
    expect(first).not.toHaveBeenCalled();
    await result.current.validateWithTrigger(["blur"], "blur", [first,schema], "a", api);
  });
  expect(first).toHaveBeenCalledWith("a",api);
  expect(schema.safeParseAsync).toHaveBeenCalledWith("a");
  expect(result.current.errorMessage).toBe("Too short");
  await act(async () => { expect(await result.current.validate(schema, "")).toBe(false); });
  expect(result.current.errorMessage).toBe("Schema error");
  const error = new Error("Offline");
  await expect(result.current.validate(() => Promise.reject(error), "")).rejects.toBe(error);
  expect(result.current.errorMessage).toBe("Schema error");
  await act(async () => { expect(await result.current.validate(undefined, "")).toBe(true); });
  expect(result.current.errorMessage).toBe("");
});

it("reads schema results returned by function rules in registered form fields", async () => {
  const options = {field:"code", label:"Code",model:{code:"A01"}};
  expect(await validateItem({...options, rules:() => ({success:true,data:"A01"})})).toBeUndefined();
  expect(await validateItem({...options, rules:() => ({success:false,error:{issues:[{message:"Invalid code"}]}})}))
    .toMatchObject({field:"code",message:"Invalid code"});
});
