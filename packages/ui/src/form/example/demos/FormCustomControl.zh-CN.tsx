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
          禁用表单
        </MpCheckbox>
        <MpCheckbox checked={readOnly} editMode="direct" onValueChange={(v) => setReadOnly(v === true)}>
          只读字段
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
          label="确认状态"
          help="自定义控件通过 useFormItem 接入校验"
          rules={[(value) => Boolean(value) || "请先确认"]}
        >
          <CustomConfirmField
            value={formData.confirmed}
            onChange={(confirmed) => setFormData({ confirmed })}
          >
            点我切换
          </CustomConfirmField>
        </MpFormItem>
      </MpForm>
      <MpSpace>
        <MpButton onClick={() => void formRef.current?.validate()}>校验</MpButton>
        <MpButton onClick={() => formRef.current?.resetFields()}>重置</MpButton>
      </MpSpace>
      <p role="status" style={{ margin: 0 }}>
        确认值：{String(formData.confirmed)}
      </p>
    </MpSpace>
  );
}
