Demo text follows the site language selector without activating a local locale dictionary.

Disabled segments reuse Button disabled colors and suppress interaction feedback. Disabling the entire group also removes its elevation; disabling only the menu button blocks menu opening and closes an uncontrolled open menu.

Both segments inherit the same `variant`, `status` and custom colors. The arrow uses `icon`; its layout does not change the shared palette.

### Introduction

Combines a primary action button with a menu of related actions. The main button performs the action and the trailing button opens the menu.

Examples use `Message.info(...)`, supported on both platforms. Selection closes the menu by default; only the repeated-selection example keeps it open while showing a Message. The outline / text arrow retains a transparent background.

## Basic examples

### Basic usage

The main button publishes; the arrow opens related actions. Options have stable values and include a disabled action.

<demo src="../example/demos/SplitButtonDemo.en-US.tsx"></demo>

## Appearance and states

### Variants

Compare default, outline, tonal and text variants.

<demo src="../example/demos/SplitButtonVariants.en-US.tsx"></demo>

### Disabled states

Compare disabling the whole group, only the main button and only the menu button. Overall disabled cannot be overridden by `disabled: false` on either child.

<demo src="../example/demos/SplitButtonDisabledActions.en-US.tsx"></demo>

### Appearance configuration comparison

Choose a dimension to compare all its values side by side while keeping other settings and content identical. Change the other settings to inspect combinations; input specimens share one model.

<details>
<summary>Configuration details and limits</summary>

#### Five sizes

All five sizes are supported: xs, sm, md (default), lg and xl. Examples wrap on narrow screens.

#### Appearance combinations

Use this example for a primary action and secondary menu. Adjust status, size and compare the component with the same data. Keep the content unchanged while comparing the available settings.

</details>

<demo src="../example/demos/SplitButtonAppearance.en-US.tsx"></demo>

## Content and presentation

### Popup and repeated selection

Use `bottom-start`, an 8px vertical offset and a 160px maximum height. With `hideOnSelect={false}`, repeated selections keep the menu open and display the latest value.

Use `placement` to position the extra-actions menu. See `MenuPlacement` for the available values.

The menu trigger defaults to a localized "More actions" name. Override it with `aria-label` or `aria-labelledby` through `triggerButtonProps`.

The main button sits at inline start and the menu button at inline end. LTR/RTL changes do not swap business actions or emit extra selections. Enter/Space retain native button behavior. The menu button opens via Up/Down and skips disabled options; Home/End reaches boundaries, Enter selects, and Escape closes and restores focus. Popovers inherit trigger direction; start/end alignment follows direction while explicit left/right stays physical. Custom downward icons are not mirrored automatically.

<demo src="../example/demos/SplitButtonRepeatSelection.en-US.tsx"></demo>

## Customization and slots

### Custom icon

Rotate the same arrow icon on both platforms using the `open` render parameter.

<demo src="../example/demos/SplitButtonCustomIcon.en-US.tsx"></demo>

## Interaction and control

### Controlled menu

Call `event.stopPropagation()` on external controls so the opening click is not also treated as an outside click. Other outside clicks still close the menu.

Use `open` and `onOpenChange` to synchronize external controls, the trigger and selection-driven closing.

<demo src="../example/demos/SplitButtonControlledMenu.en-US.tsx"></demo>

## Async and dynamic data

### Async action

Use an async `onClick` handler and control `buttonProps.loading` with business state. Reset loading on completion; the counter shows completed operations.

<demo src="../example/demos/SplitButtonAsyncAction.en-US.tsx"></demo>
