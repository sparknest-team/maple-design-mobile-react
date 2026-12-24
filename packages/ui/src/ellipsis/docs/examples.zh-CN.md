单行或多行文本省略，可选展开交互和 Tooltip。

## 基础示例

### 单行省略

<demo src="../example/demos/EllipsisSingle.zh-CN.tsx"></demo>

## 内容与展示

### 受控展开

<demo src="../example/demos/EllipsisControlled.zh-CN.tsx"></demo>

### 自定义提示

<demo src="../example/demos/EllipsisTooltip.zh-CN.tsx"></demo>

## 数据与选项

### 多行省略

`expandTrigger` 仅支持 `click`；非法值在开发环境会输出警告，运行时不启用按钮角色、点击或键盘展开。`lineClamp` 接受有限数字或数字字符串，至少 1 行，向下取整；不足 1、非有限或非法字符串警告后回退普通单行，清除旧多行样式。推荐正文使用纯文本或无独立交互的行内内容；默认 Tooltip 仍不检测是否实际溢出，开启时可通过 Tab 聚焦，自定义提示与展开的受控协议保持不变。

<demo src="../example/demos/EllipsisMulti.zh-CN.tsx"></demo>

## 交互与控制

### 交互展开

<demo src="../example/demos/EllipsisDemo.zh-CN.tsx"></demo>
