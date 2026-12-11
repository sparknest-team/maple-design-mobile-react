import { describe, expect, it, vi } from "vitest";
import { getAutoCompleteOptions, getAutoCompleteSelection } from "../options";

describe("AutoComplete candidates", () => {
  const raw = { id: 123, title: "North", locked: true };
  const options = [{ isGroup: true as const, label: "Places", options: [raw] }, "South"];
  const fieldNames = { value: "id", label: "title", disabled: "locked" };
  it("retains matching groups and the original mapped data", () => {
    const catalog = getAutoCompleteOptions(options, "NOR", { fieldNames });
    expect(catalog.entries).toHaveLength(1);
    expect(catalog.entries[0]).toMatchObject({ label: "Places", options: [{ value: 123, disabled: true }] });
    const first = [...catalog.byKey.values()][0]!;
    const selection = getAutoCompleteSelection(first, { maxLength: 2 });
    expect(selection.value).toBe("12");
    expect(selection.option.value).toBe("123");
    expect(selection.option.raw).toBe(raw);
  });
  it("uses configured fields and case sensitivity and leaves remote results intact by default", () => {
    expect(getAutoCompleteOptions(options, "123", { fieldNames }).entries).toHaveLength(0);
    expect(getAutoCompleteOptions(options, "123", { fieldNames, searchFields: ["value"] }).entries).toHaveLength(1);
    expect(getAutoCompleteOptions(options, "north", { fieldNames, caseSensitive: true }).entries).toHaveLength(0);
    expect(getAutoCompleteOptions(options, "other", { fieldNames, remote: true }).entries).toHaveLength(2);
    const filterOption = vi.fn((_text: string, item: unknown) => item === raw);
    expect(getAutoCompleteOptions(options, "", { fieldNames, filterOption }).entries).toHaveLength(2);
    expect(filterOption).not.toHaveBeenCalled();
    expect(getAutoCompleteOptions(options, "other", { fieldNames, remote: true, filterOption }).entries).toHaveLength(1);
    expect(filterOption).toHaveBeenCalledWith("other", raw);
  });
  it("uses the same Unicode and error-only limits as free text", () => {
    const catalog = getAutoCompleteOptions(["🌲🌲"], "", {});
    const item = [...catalog.byKey.values()][0]!;
    for (const invalid of [null, -1, { length: 1, errorOnly: 0 }]) {
      expect(getAutoCompleteSelection(item, { maxLength: invalid as number }).value).toBe("🌲🌲");
    }
    expect(getAutoCompleteSelection(item, { maxLength: 3 }).value).toBe("🌲");
    expect(getAutoCompleteSelection(item, { maxLength: { length: 1, errorOnly: true } }).value).toBe("🌲🌲");
    expect(getAutoCompleteSelection(item, { maxLength: 1, wordLength: s => [...s].length,
      wordSlice: (s, n) => [...s].slice(0, n).join("") }).value).toBe("🌲");
  });
});
