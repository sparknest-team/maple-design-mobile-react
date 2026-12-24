# Form 表单

具有数据收集、校验和提交功能的表单，搭配 `FormItem` 使用。`FormItem` 设置 `label` 时渲染外置标签并关闭控件浮动提示，未设置时控件继续使用浮动占位文案；输入与选择字段默认使用 `outline` 外观。

[API 参考](./api.zh-CN.md) · [按章节阅读示例](./examples.zh-CN.md)

## 表单状态继承

```tsx
import { useState } from "react";

export default function NotificationSettings() {
  const [includePhone, setIncludePhone] = useState(false);
  const [locked, setLocked] = useState(true);
  const [delivery, setDelivery] = useState(false);
  const [urgent, setUrgent] = useState(true);
  const [saved, setSaved] = useState(false);
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  return (
    <section>
      <MpButton htmlType="button" onClick={() => setLocked((previous) => !previous)}>
        {locked ? "允许编辑" : "锁定表单"}
      </MpButton>
      <MpForm
        layout="horizontal"
        autoLabelWidth
        itemDivider
        labelAlign="start"
        disabled={locked}
        scrollToError="start"
        scrollToErrorOffsetY="12px"
        model={{ delivery, urgent }}
        onModelChange={(next) => {
          setDelivery(next.delivery === true);
          setUrgent(next.urgent === true);
        }}
        onReset={() => setSaved(false)}
        onSubmitSuccess={() => setSaved(true)}
      >
        <MpForm.Item
          field="delivery"
          tooltip="配送状态变化时接收通知。"
          label="配送通知"
          help="解锁后可以修改配送通知。"
        >
          <MpSwitch
            value={delivery}
            onValueChange={(value) => {
              setDelivery(value === true);
              setSaved(false);
            }}
          />
        </MpForm.Item>
        <MpForm.Item
          label="紧急通知"
          field="urgent"
          disabled={false}
          rules={(value: unknown) => value === true || "请开启紧急通知后再保存。"}
        >
          <MpSwitch
            value={urgent}
            onValueChange={(value) => {
              setUrgent(value === true);
              setSaved(false);
            }}
          />
        </MpForm.Item>
        <MpSpace>
          <MpButton status="primary" htmlType="submit">
            保存设置
          </MpButton>
          <MpButton htmlType="reset">重置设置</MpButton>
        </MpSpace>
        {saved && <p role="status">设置已保存。</p>}
      </MpForm>
      <section aria-label="配送联系方式">
        <MpCheckbox checked={includePhone} editMode="direct" onValueChange={(v) => setIncludePhone(v === true)}>
          添加联系电话
        </MpCheckbox>
        <MpForm.Item label="配送联系方式">
          <MpInput
            type="email"
            aria-label={includePhone ? "电子邮箱" : undefined}
            value={email}
            onValueChange={(v) => setEmail(v ?? "")}
          />
          {includePhone && (
            <MpInput type="tel" aria-label="联系电话" value={phone} onValueChange={(v) => setPhone(v ?? "")} />
          )}
        </MpForm.Item>
      </section>
    </section>
  );
}
```

表单项默认在值变更时校验。Input 输入文字会触发 `input`，确认已修改的值会触发 `change`。Switch 切换值会触发 `change`。在 Form.Item 上设置 `validateTrigger={["input", "blur"]}`，可以在输入和失焦时检查字段。传入空数组后，字段仍会在提交表单或显式调用 `validate`、`validateField` 时校验。

字段编辑器打开时提交表单，焦点会回到编辑器，`onSubmitFailed` 会收到 `errors.editing`。确认或取消草稿后可以重新提交。

确认草稿时，字段规则可以读取草稿值，校验上下文中的对应字段也会取草稿值。校验失败时，编辑器保持打开，可以直接修改。校验通过后，已修改的值会进入 `beforeCommit`，守卫放行后才触发 `onChange`。

通过 Form 的 ref 调用 `resetFields()` 可以重置所有已挂载字段，也可以传入字段路径或路径数组来指定范围。表单内的重置按钮会重置所有已挂载字段。示例通过 `onModelChange` 接收重置后的模型。使用 `setFields` 可以修改指定值或显示服务端返回的提示，例如 `formRef.current?.setFields({ urgent: { message: "请确认此设置。" } })`。

设置 `scrollToError="start"` 或 `"end"`，可按页面顺序定位到第一个或最后一个错误字段。使用 `scrollToErrorOffsetY` 为固定页头留出距离，也可通过 Form 的 ref 调用 `scrollToField(field)` 主动定位。

通过 React Portal 渲染的字段可以在自己的滚动容器内定位。多个已注册字段同名时，`scrollToField(name)` 定位到最先注册的字段；校验失败时的自动定位按渲染顺序选择。错误或帮助文案正在淡出时，会等退出过渡结束后再测量字段位置。

水平布局下，`autoLabelWidth` 会将参与测量的标签列对齐到最宽的可见标签。单个 Form.Item 可用 `labelColFlex` 指定自己的宽度。标签和控件分别通过 `labelAlign`、`contentAlign` 设置对齐方向。

从包根入口或 `/form` 子路径导入 `formProps`、`formItemProps`。使用 `Form.setPropsDefaults` 设置表单默认值，使用 `Form.Item.setPropsDefaults` 设置字段默认值。设置 `feedback` 后，Input、InputNumber 和 Textarea 会随校验状态显示反馈图标。

## 自定义表单字段

在自定义控件中调用 `useFormItem()` 读取禁用、只读、尺寸及校验状态。把控件事件传给 `eventHandlers`，表单项会按配置的时机校验。可用 `uninject: true` 在独立控件中跳过继承。

通过表单项 ref 调用 `validate()` 获取当前字段的校验结果，`clearValidate()` 或 `resetValidation()` 清除反馈，`resetField()` 或 `reset()` 恢复初始值。受控表单通过 `onModelChange` 接收更新后的模型。

通过 `Form.useForm()` 读取最近一层表单的模型、布局和配置。表单外的 `form` 为 `undefined`。自定义字段可用 `form.registerField(controller)` 加入校验、重置和反馈更新，卸载时调用它返回的注销函数。

自定义字段在异步提交期间变更时，可调用 `form.invalidateSubmitInputs()` 丢弃这次提交的结果。单独调用 `validate()` 或 `validateField()` 时，仍可接收本次校验的结果和回调。

```tsx
import { useId, useRef, useState } from "react";
import { type FormItemInstance, useFormErrorDescription, useFormItem } from "@maple-design/ui-react/form";

function PickupField({ id, update }: { id: string; update: (value: string) => void }) {
  const { form } = MpForm.useForm();
  const value = String(form?.model?.code ?? "");
  const field = useFormItem();
  const { describe } = useFormErrorDescription();
  return (
    <MpInput
      id={id}
      value={value}
      inputMode="numeric"
      editMode="direct"
      disabled={field.mergedDisabled}
      readOnly={field.mergedReadonly}
      aria-invalid={field.mergedStatus === "danger" ? true : undefined}
      aria-describedby={describe(id + "-hint")}
      onBlur={field.eventHandlers.onBlur}
      onValueChange={(next) => {
        update(next ?? "");
        field.eventHandlers.onChange?.();
      }}
    />
  );
}

export default function PickupCodeForm() {
  const id = useId();
  const item = useRef<FormItemInstance>(null);
  const [code, setCode] = useState("");
  const [locked, setLocked] = useState(false);
  return (
    <section>
      <MpCheckbox checked={locked} editMode="direct" onValueChange={(v) => setLocked(v === true)}>
        锁定表单
      </MpCheckbox>
      <MpForm model={{ code }} onModelChange={(next) => setCode(String(next.code))} disabled={locked}>
        <MpForm.Item
          ref={item}
          field="code"
          label="取件码"
          htmlFor={id}
          validateTrigger="blur"
          rules={(value) => /^\d{4}$/.test(String(value)) || "取件码必须是四位数字。"}
        >
          <PickupField id={id} update={setCode} />
        </MpForm.Item>
        <MpSpace>
          <MpButton disabled={locked} htmlType="button" onClick={() => void item.current?.validate()}>
            校验取件码
          </MpButton>
          <MpButton disabled={locked} htmlType="button" onClick={() => item.current?.resetField()}>
            重置取件码
          </MpButton>
        </MpSpace>
        <p id={id + "-hint"}>输入四位数字，离开输入框时校验。</p>
      </MpForm>
    </section>
  );
}
```

## 独立字段校验

离开输入框时按规则校验。连续异步校验时，最近一次调用更新错误文案。重置会清空错误并使等待中的结果失效。规则抛出的异常由调用方处理。

```tsx
import { useId, useState } from "react";

export default function TrackingNumber() {
  const id = useId();
  const [number, setNumber] = useState("");
  const { errorMessage, validateWithTrigger, resetValidation } = MpForm.useValidation();
  const rule = (value: string) => /^[A-Z]{2}[0-9]{4}$/.test(value) || "请输入两位大写字母和四位数字。";
  return (
    <section>
      <MpInput
        id={id}
        aria-label="运单号"
        placeholder="运单号"
        editMode="direct"
        value={number}
        aria-invalid={Boolean(errorMessage)}
        aria-describedby={errorMessage ? id + "-error" : undefined}
        onValueChange={(value) => setNumber(value ?? "")}
        onBlur={() => void validateWithTrigger(["blur"], "blur", rule, number)}
      />
      <MpButton htmlType="button" onClick={resetValidation}>
        清除校验结果
      </MpButton>
      <p role="status" id={id + "-error"}>
        {errorMessage}
      </p>
    </section>
  );
}
```

## 无障碍与进阶说明

- 通过 `setFields` 显示服务端错误。校验请求抛错后，已有错误仍可读取，下一次校验成功后会清除。
- React 19.2 及以上的 `Activity` 隐藏 `noStyle` 字段时，父级会移除它的可见校验说明。隐藏期间可用 `setFields` 更新错误，重新显示时会恢复最新说明。
- 当 Input 或 Slider 的编辑弹层挂载到另一个 DOM 根节点时，表单错误或纯文本帮助说明会在弹层内提供。若要引用自定义提示元素，请将弹层挂载到与提示相同的根节点。

## TypeScript 类型

表单类型可从包根入口或 `/form` 导入。标签列和控件列配置使用 `FormColProps`，标签宽度使用 `FormLabelFlex`。必填星号位置和字段校验状态分别使用 `FormItemAsteriskPosition` 和 `FormItemValidateStatus`。

`await form.validate()` 的结果类型是 `FormValidateErrors`。校验通过时返回 `undefined`，失败时可按字段名读取校验错误。`onSubmitFailed` 回调中的每项错误使用 `FormSubmitError`，也涵盖字段仍在编辑而无法提交的情况。

表单编辑模式使用 `FormFieldEditMode`，可复用的草稿提交守卫使用 `FormBeforeFieldCommit`。守卫接收草稿值、原值和取消信号，触发事件为可选项。`FormEmits` 描述提交和重置回调。`FormSlots` 和 `FormItemSlots` 描述 React 内容属性，包括 `children` 及表单项的 `label`、`help`、`extra`。
