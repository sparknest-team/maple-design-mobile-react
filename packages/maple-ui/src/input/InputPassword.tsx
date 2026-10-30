"use client";
import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { Input } from "./Input";
import { useInputGroup } from "./context";
import type { InputPasswordProps } from "./props";
export const InputPassword = forwardRef<HTMLInputElement, InputPasswordProps>(
  function InputPassword(
    {
      visibility,
      defaultVisibility = false,
      visibilityToggle = true,
      onVisibilityChange,
      suffix,
      ...props
    },
    ref,
  ) {
    const [local, setLocal] = useState(defaultVisibility);
    const visible = visibility ?? local;
    const input = useRef<HTMLInputElement>(null);
    const selection = useRef<[number | null, number | null] | null>(null);
    const { disabled } = useInputGroup(props);
    useImperativeHandle(ref, () => input.current!, []);
    useEffect(() => {
      const saved = selection.current;
      selection.current = null;
      if (saved && input.current && saved[0] !== null && saved[1] !== null)
        input.current.setSelectionRange(saved[0], saved[1]);
    }, [visible]);
    return (
      <div className="mp-input-password">
        <Input
          {...props}
          ref={input}
          type={visible ? "text" : "password"}
          suffix={
            <>
              {visibilityToggle && (
                <button
                  type="button"
                  className="mp-input-password__toggle"
                  disabled={disabled}
                  aria-label={visible ? "隐藏密码" : "显示密码"}
                  aria-pressed={visible}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => {
                    selection.current = [
                      input.current?.selectionStart ?? null,
                      input.current?.selectionEnd ?? null,
                    ];
                    if (visibility === undefined) setLocal(!visible);
                    onVisibilityChange?.(!visible);
                  }}
                >
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <path
                      d="M2 10s3-5 8-5 8 5 8 5-3 5-8 5-8-5-8-5Z"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                    <circle
                      cx="10"
                      cy="10"
                      r="2.3"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                    {visible && (
                      <path
                        d="m3 3 14 14"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      />
                    )}
                  </svg>
                </button>
              )}
              {suffix}
            </>
          }
        />
      </div>
    );
  },
);
export default InputPassword;
