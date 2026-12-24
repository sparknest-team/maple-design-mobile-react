Maple semantic utility **class names always carry the `mp-` prefix**, and CSS variables use `--mp-*`, with no unprefixed aliases.

Import the utility stylesheet (theme CSS variables must also be loaded):

```ts
import "@maple-design/ui-react/utilities/style";
```

### Corner radius and component shape boundaries

- **Custom layout containers**: Use atomic radius utilities or System radius tokens (`--mp-sys-radius-sm / md / lg / pill`).
- **Component defaults & brand skins**: Driven by theme presets (`Themes.default`, `Themes.firefly`) and public component radius tokens (`--mp-button-border-radius`, `--mp-tag-border-radius`, `--mp-search-field-border-radius`).
- **Per-instance geometry**: Use the component `shape` prop (`'default' | 'rounded' | 'pill' | 'circle'`) for bidirectional local overrides rather than overriding component shells with utility classes; `variant` controls surface hierarchy only.

## Basic examples

### Basic usage

<demo src="../example/basic.en-US.tsx"></demo>
