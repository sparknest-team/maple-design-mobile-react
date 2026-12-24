Icons are independent SVG React components. Use the Resolver for on-demand imports and the `Icon` wrapper to control size, color, and rotation.

On-demand imports retain only the helpers and individual SVG components you use.

## Basic examples

### Basic Usage

Icons inherit the surrounding text size and color. Set `size={20}` for a fixed 20px icon.

<demo src="../example/demos/IconBasic.en-US.tsx"></demo>

## Appearance and states

### Icon size and color

Compare size and color independently of rotation, animation and click handling.

<demo src="../example/demos/IconAppearance.en-US.tsx"></demo>

## Content and presentation

### Rotate and Spin

Use `rotate` for a static angle and `spin` for continuous rotation; they can be combined.

<demo src="../example/demos/IconMotion.en-US.tsx"></demo>

### All Icons

Both libraries use the same canonical names. Search ignores surrounding whitespace and case; clearing restores all icons. Larger cards wrap the complete name. Click or press Enter / Space to copy a standalone on-demand import example. Copying uses the Clipboard API and requires a secure context and clipboard permission; failures display an error.

<demo src="../example/demos/IconCatalogDemo.en-US.tsx"></demo>

## Customization and slots

### Custom Icon

Place a custom SVG inside `MpIcon`; the `Icon` wrapper controls its size and color. Turn off custom artwork to reveal the current registered icon immediately.

<demo src="../example/demos/IconCustom.en-US.tsx"></demo>

## Interaction and control

### Click Event

<demo src="../example/demos/IconButtonDemo.en-US.tsx"></demo>

### Dynamic Name

`name` is a kebab-case name such as `arrow-left`. It resolves icons registered in the current `IconProvider` and does not load the entire library. Click the button to switch the name and icon together. When `children` are provided, they take priority over `name`.

<demo src="../example/demos/IconDemo.en-US.tsx"></demo>

## Lifecycle and edge cases

### Name Changes and Lifecycle

This example uses React 19.2 `Activity`. Change the name while hidden and reveal the latest icon without replaying old animations. Unregistered names render no glyph.

<demo src="../example/demos/IconLifecycle.en-US.tsx"></demo>
