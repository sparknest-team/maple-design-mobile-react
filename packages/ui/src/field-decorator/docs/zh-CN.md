# FieldDecorator 字段装饰器

给装饰器和原生输入传入同一个 `id`，让浮动标签关联到输入。把 `aria-describedby` 和校验状态设置在输入控件上，由消费者持有值并在 `onClear` 中更新。

`loadingMode="default"` 显示加载指示器，`loadingMode="line"` 显示进度线。加载时仍可编辑，只读和禁用单独控制。用 `loadingIcon` 替换默认指示器。
