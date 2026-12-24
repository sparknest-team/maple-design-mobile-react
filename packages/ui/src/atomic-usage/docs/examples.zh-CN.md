日常原子类名速查：

- 类名一律带 `mp-`，不提供无前缀别名
- 数值间距 / 宽高：`1 = 1px`，如 `mp-p-8` 为 8px、`mp-h-40` 为 40px
- 状态写在前面：`hover:mp-opacity-80`、`focus:mp-border-primary`
- 断点本身不加 `mp-`：`sm:mp-flex`、`md:mp-p-24`

UnoCSS 与 Tailwind **类名相同**，项目里二选一配置即可。

## 基础示例

### 基础用法

<demo src="../example/basic.zh-CN.tsx"></demo>
