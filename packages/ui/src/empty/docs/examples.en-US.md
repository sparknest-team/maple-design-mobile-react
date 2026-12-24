Shown when the current view has no data. Examples match Cedar Design Web, with a more compact mobile layout.

## Basic examples

### Basic Usage

Basic empty state. Without `description`, the i18n copy is used.

<demo src="../example/demos/EmptyBasic.en-US.tsx"></demo>

## Appearance and states

### Image Size

`imageSize` accepts `xs` `sm` `md` `lg` `xl`, or a number.

<demo src="../example/demos/EmptySizes.en-US.tsx"></demo>

## Content and presentation

### Empty-state image and actions

Compare custom artwork and extra actions to distinguish content replacement from supplemental controls.

<details>
<summary>Configuration details and limits</summary>

#### Custom Image and Copy

Customize the illustration with `image` or child copy. Use `imageUrl` for an image source.

#### Extra Action

Reload updates a local attempt counter and description only; it does not call a service. Provide your own request and result state for real reload behavior.

Add actions with `extra`.

</details>

<demo src="../example/demos/EmptyDemo.en-US.tsx"></demo>

### Show and Hide

Use the two buttons to toggle the image and description independently, then restore them. Hiding both regions does not hide the entire component or its `extra` region.

`showIcon` and `showDescription` toggle the illustration and copy.

<demo src="../example/demos/EmptyVisibility.en-US.tsx"></demo>
