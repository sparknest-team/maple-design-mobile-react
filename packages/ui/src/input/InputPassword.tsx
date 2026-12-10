"use client";
import { IconEye } from "@maple-design/icons-react/icon-eye";
import { IconEyeInvisible } from "@maple-design/icons-react/icon-eye-invisible";
import { useI18n } from "../locale-provider/LocaleProvider";
import { forwardRef, useContext, useRef, useState } from "react";
import { FormFieldContext } from "../form/context";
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
      onVisibilityUpdate,
      suffix,
      ...props
    },
    ref,
  ) {
    const { t } = useI18n();
    const [local, setLocal] = useState(defaultVisibility);
    const latestLocal = useRef(local);
    const visible = visibility ?? local;
    const formField = useContext(FormFieldContext);
    const readPretty = props.readPretty ?? formField.readPretty;
    const { disabled } = useInputGroup(props);
    return (
      <div className="mp-input-password">
        <Input
          {...props}
          ref={ref}
          type={visible && !readPretty ? "text" : "password"}
          suffix={visibilityToggle ? (
            <>
              <button
                type="button"
                className="mp-input-password__toggle"
                disabled={disabled}
                aria-label={t(visible ? "common.hidePassword" : "common.showPassword")}
                aria-pressed={visible}
                onMouseDown={(event) => event.preventDefault()}
                onClick={event => {
                  if (event.currentTarget.matches(":disabled")) {
                    event.preventDefault();
                    event.stopPropagation();
                    return;
                  }
                  const next = !(visibility ?? latestLocal.current);
                  latestLocal.current = next;
                  setLocal(next);
                  onVisibilityChange?.(next);
                  onVisibilityUpdate?.(next);
                }}
              >
                {visible ? <IconEyeInvisible /> : <IconEye />}
              </button>
              {suffix}
            </>
          ) : suffix}
        />
      </div>
    );
  },
);
export default InputPassword;
