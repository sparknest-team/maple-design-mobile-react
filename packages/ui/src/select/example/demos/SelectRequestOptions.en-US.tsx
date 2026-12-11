import { useState } from "react";
import type {
  SelectProps,
  SelectOptionsLoader,
} from "@maple-design/ui-react/select";
const request: SelectOptionsLoader = async (query, { signal }) => {
  await new Promise<void>((resolve, reject) => {
    const abort = () => {
      clearTimeout(timer);
      reject(new Error("Cancelled"));
    };
    const timer = setTimeout(() => {
      signal.removeEventListener("abort", abort);
      resolve();
    }, 300);
    if (signal.aborted) {
      abort();
      return;
    }
    signal.addEventListener("abort", abort, { once: true });
  });
  return [
    { value: "a", label: "Alice" },
    { value: "b", label: "Bob" },
  ].filter((option) =>
    option.label.toLowerCase().includes(query.toLowerCase()),
  );
};
export default function SelectRequestOptions() {
  const [value, setValue] = useState<SelectProps["value"]>("");
  const [error, setError] = useState("");
  return (
    <MpSpace direction="column">
      <MpSelect
        value={value}
        onValueChange={setValue}
        options={request}
        filterable
        onLoadError={() => setError("Load failed")}
        aria-label="Select a person"
      />
      <p role="alert">{error}</p>
      <p>Selected: {String(value ?? "")}</p>
    </MpSpace>
  );
}
