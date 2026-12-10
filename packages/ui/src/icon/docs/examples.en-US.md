## Basic examples

### Basic Usage

Icons inherit the surrounding text size and color. Set `size="40"` for a fixed 40px icon.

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

Both libraries use the same canonical names. Click a card to copy a standalone on-demand import example.

<demo src="../example/demos/IconCatalogDemo.en-US.tsx"></demo>

## Customization and slots

### Custom Icon

Turn off custom artwork to reveal the current registered icon immediately.

<demo src="../example/demos/IconCustom.en-US.tsx"></demo>

## Interaction and control

### Click Event

<demo src="../example/demos/IconButtonDemo.en-US.tsx"></demo>

### Dynamic Name

<demo src="../example/demos/IconDemo.en-US.tsx"></demo>

## Lifecycle and edge cases

### Name Changes and Lifecycle

This example uses React 19.2 Activity. Change the name while hidden and reveal the latest icon. Unregistered names render no glyph.

<demo src="../example/demos/IconLifecycle.en-US.tsx"></demo>

## Additional examples

### DOM click boundary

Try both controls and compare their click counts.

<demo src="../example/demos/IconClickBoundary.en-US.tsx"></demo>
