## API

通过 `@maple-design/ui-react/code` 导入 `Code` 及相关类型。加载 `@maple-design/ui-react/code/style` 使用组件样式。

### Code Props

当目标语法或主题尚未加载或不可用时，组件保持回退渲染纯文本源码。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `code` | 要展示的源代码文本。 | `string` | `""` |
| `language` | 语法高亮语言标识。 | `string` | `""` |
| `theme` | 语法高亮主题名称；省略时从最近的 `HighlighterProvider` 读取。 | `string` | - |
| `wordWrap` | 是否开启超长代码行自动折行。 | `boolean` | `false` |
| `trim` | 是否在渲染与高亮前自动去除源码首尾空白。 | `boolean` | `true` |

### Code Methods

`ref`（类型 `CodeInstance`）指向代码块根部原生 `HTMLDivElement`。

## Types

```ts
import {
  Code,
  type CodeInstance,
  type CodeProps,
} from '@maple-design/ui-react'
```

| 导出项 | 说明 |
| --- | --- |
| `CodeProps` | `Code` 组件属性接口类型。 |
| `CodeInstance` | 根 `HTMLDivElement` 引用类型。 |
| `codeProps` | 组件运行时默认属性定义对象。 |

## CSS Variables

以下为组件使用的 css 变量，可以使用 [ThemeProvider 组件](/zh-CN/components/theme-provider/) 进行样式定制。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-code-font-size` | `14px` | `font-size` |
| `--mp-code-line-height` | `1.7` | `line-height` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-code-font-size: 14px;
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
