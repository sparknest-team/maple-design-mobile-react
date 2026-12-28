import { useRef, useState, type ReactNode } from "react";
import { type FormInstance, useFormErrorDescription, useFormItem } from "@maple-design/ui-react/form";

function CustomConfirmField({
  value,
  disabled,
  readOnly,
  ariaDescribedBy,
  onChange,
  children,
}: {
  value: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  ariaDescribedBy?: string;
  onChange: (next: boolean) => void;
  children?: ReactNode;
}) {
  const { describe } = useFormErrorDescription();
  const { mergedDisabled, mergedReadonly, mergedStatus, eventHandlers } = useFormItem({
    disabled,
    readOnly,
  });

  return (
    <div
      style={{
        cursor: mergedDisabled || mergedReadonly ? "not-allowed" : "pointer",
        color:
          mergedDisabled || mergedReadonly
            ? "var(--mp-sys-color-content-disabled)"
            : mergedStatus === "danger"
              ? "var(--mp-sys-color-status-danger)"
              : undefined,
      }}
    >
      <MpButton
        htmlType="button"
        variant="text"
        role="checkbox"
        aria-checked={value}
        aria-readonly={mergedReadonly}
        aria-invalid={mergedStatus === "danger" ? true : undefined}
        aria-describedby={describe(ariaDescribedBy)}
        disabled={mergedDisabled}
        onClick={(event) => {
          if (mergedDisabled || mergedReadonly) return;
          onChange(!value);
          eventHandlers.onChange?.(event);
        }}
        onFocus={eventHandlers.onFocus}
        onBlur={eventHandlers.onBlur}
      >
        <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
          {value ? (
            <MIconCheckboxMarkedCircleFill style={{ fontSize: 20 }} />
          ) : (
            <MIconCloseCircleFill style={{ fontSize: 20 }} />
          )}
          {children}
        </span>
      </MpButton>
    </div>
  );
}

export default function FormCustomControl() {
  const formRef = useRef<FormInstance>(null);
  const [formData, setFormData] = useState({ confirmed: false });
  const [disabled, setDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);

  return (
    <MpSpace direction="column" align="stretch" size={12}>
      <MpSpace wrap>
        <MpCheckbox checked={disabled} editMode="direct" onValueChange={(v) => setDisabled(v === true)}>
          Disable form
        </MpCheckbox>
        <MpCheckbox checked={readOnly} editMode="direct" onValueChange={(v) => setReadOnly(v === true)}>
          Readonly field
        </MpCheckbox>
      </MpSpace>
      <MpForm
        ref={formRef}
        editMode="direct"
        model={formData}
        disabled={disabled}
        onModelChange={(next) => setFormData({ confirmed: next.confirmed === true })}
      >
        <MpFormItem
          field="confirmed"
          readOnly={readOnly}
          label="Confirmation"
          help="The custom control participates in validation through useFormItem"
          rules={[(value) => Boolean(value) || "Please confirm"]}
        >
          <CustomConfirmField
            value={formData.confirmed}
            onChange={(confirmed) => setFormData({ confirmed })}
          >
            Click to toggle
          </CustomConfirmField>
        </MpFormItem>
      </MpForm>
      <MpSpace>
        <MpButton onClick={() => void formRef.current?.validate()}>Validate</MpButton>
        <MpButton onClick={() => formRef.current?.resetFields()}>Reset</MpButton>
      </MpSpace>
      <p role="status" style={{ margin: 0 }}>
        Confirmed: {String(formData.confirmed)}
      </p>
    </MpSpace>
  );
}
