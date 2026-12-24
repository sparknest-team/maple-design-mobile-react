Maple 语义工具类的**类名统一带库前缀** `mp-`，CSS 变量前缀为 `--mp-*`，避免混用撞名，不提供无前缀别名。

引入工具样式（需已加载主题变量）：

```ts
import "@maple-design/ui-react/utilities/style";
```

### 圆角与组件几何职责边界

- **自定义布局节点**：使用圆角原子类或 System 圆角变量（`--mp-sys-radius-sm / md / lg / pill`）。
- **组件默认圆角与品牌皮肤**：由主题预设（如 `Themes.default`、`Themes.firefly`）与组件公开圆角变量（`--mp-button-border-radius`、`--mp-tag-border-radius`、`--mp-search-field-border-radius`）统一驱动。
- **单实例几何覆写**：使用组件 `shape` 属性（`'default' | 'rounded' | 'pill' | 'circle'`）表达双向局部几何形态，不要通过工具类强行覆盖组件外轮廓；`variant` 仅负责视觉填充与描边层级。

## 基础示例

### 基础用法

<demo src="../example/basic.zh-CN.tsx"></demo>
