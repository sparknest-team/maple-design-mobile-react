import { useLayoutEffect } from "../_utils/use-layout-effect";
import { notifyService } from "../_utils/notify-service";
import { useRef, useState } from "react";
import {
  normalizeChoiceOptions,
  type ChoiceOptionInput,
  type ChoiceFieldNames,
} from "./choice-options";
export type ChoiceOptions =
  | readonly ChoiceOptionInput[]
  | ((
      query: string,
      context: { signal: AbortSignal },
    ) => readonly ChoiceOptionInput[] | Promise<readonly ChoiceOptionInput[]>);
export function useChoiceOptions(
  options: ChoiceOptions | undefined,
  fieldNames: ChoiceFieldNames | undefined,
  blocked: boolean,
  onLoadError: ((error: unknown) => void) | undefined,
) {
  const [source, setSource] = useState<{
    owner: typeof options;
    data: readonly ChoiceOptionInput[];
    loading: boolean;
  }>();
  const errorHandler = useRef(onLoadError);
  useLayoutEffect(() => {
    errorHandler.current = onLoadError;
  }, [onLoadError]);
  useLayoutEffect(() => {
    if (typeof options !== "function" || blocked) return;
    const controller = new AbortController();
    let settled = false;

    async function load(loader: Extract<typeof options, Function>) {
      await Promise.resolve();
      if (controller.signal.aborted) return;
      setSource({ owner: loader, data: [], loading: true });
      try {
        const data = await loader("", { signal: controller.signal });
        if (!Array.isArray(data))
          throw new TypeError("Candidate loader must return an array");
        if (!controller.signal.aborted)
          setSource({ owner: loader, data, loading: false });
      } catch (reason) {
        if (controller.signal.aborted) return;
        setSource({ owner: loader, data: [], loading: false });
        notifyService(globalThis.document, errorHandler.current, reason);
      } finally {
        settled = true;
      }
    }
    void load(options);
    return () => { if (!settled) controller.abort(); };
  }, [options, blocked]);
  const remote = source?.owner === options ? source : undefined;
  const normalized = normalizeChoiceOptions(
    typeof options === "function" ? remote?.data : options,
    fieldNames,
  );
  return { normalized, loading: !blocked && remote?.loading };
}
