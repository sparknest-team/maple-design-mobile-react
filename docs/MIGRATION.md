# 组件迁移进度

各 Vue 入口对应的 React 实现、交互测试、中英文示例、打包消费结果和待验收项，统一记录在[组件重写进度](REWRITE-PROGRESS.md)。

源码入口覆盖、共用测试归属和中英文示例文件盘点见[源码覆盖盘点](SOURCE-COVERAGE.md)。入口覆盖与逐项行为验收分别登记。

## 常用属性对应

| Vue | React |
| --- | --- |
| Checkbox 的 `modelValue`、`defaultValue` | `checked`、`defaultChecked` |
| FormItem 的 `for` | `htmlFor` |
| Input、InputPassword 等原生输入的 `autofocus`、`enterkeyhint` | `autoFocus`、`enterKeyHint` |
| Carousel 的 `ariaLabel` | `aria-label` |
| Search 的 `modelField`、`update:modelField` | `field`、`onFieldChange` |
