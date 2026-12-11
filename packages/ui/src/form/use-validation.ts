"use client";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { useCallback, useRef, useState } from "react";
import { firstValidationError, type ValidationRule } from "./rules";

export function useValidation() {
  const [errorMessage, setErrorMessage] = useState("");
  const lifecycle = useRef({ revision: 0, mounted: false });
  useLayoutEffect(() => {
    const state = lifecycle.current;
    state.mounted = true;
    return () => {
      state.mounted = false;
      state.revision++;
    };
  }, []);

  const validate = useCallback(async <Value, Api = undefined>(
    rules: ValidationRule<Value, Api> | readonly ValidationRule<Value, Api>[] | undefined,
    value: Value,
    ...args: undefined extends Api ? [apis?: Api] : [apis: Api]
  ) => {
    const run = ++lifecycle.current.revision;
    const error = await firstValidationError(rules, value, args[0] as Api);
    if (lifecycle.current.mounted && run === lifecycle.current.revision) setErrorMessage(error ?? "");
    return error === undefined;
  }, []);

  const resetValidation = useCallback(() => {
    lifecycle.current.revision++;
    if (lifecycle.current.mounted) setErrorMessage("");
  }, []);

  const validateWithTrigger = useCallback(async <Trigger, Value, Api = undefined>(
    triggers: readonly Trigger[], trigger: Trigger,
    rules: ValidationRule<Value, Api> | readonly ValidationRule<Value, Api>[] | undefined,
    value: Value,
    ...args: undefined extends Api ? [apis?: Api] : [apis: Api]
  ) => {
    if (triggers.includes(trigger)) await validate<Value, Api>(rules, value, ...args);
  }, [validate]);

  return { errorMessage, validate, resetValidation, validateWithTrigger };
}
