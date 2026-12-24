Link component for hyperlink to web pages.

## Basic examples

### Basic Usage

<demo src="../example/demos/LinkDemo.en-US.tsx"></demo>

## Appearance and states

### Link sizes and semantic colors

Compare sizes and semantic colors independently of navigation, disabled interception and loading.

<details>
<summary>Configuration details and limits</summary>

#### Sizes

Text, icons and loading indicators scale together. The default size is `md`.

</details>

<demo src="../example/demos/LinkAppearance.en-US.tsx"></demo>

### Link Mode

<demo src="../example/demos/LinkNativeAttributes.en-US.tsx"></demo>

### Underline

<demo src="../example/demos/LinkUnderlineModes.en-US.tsx"></demo>

### Disabled Status

<demo src="../example/demos/LinkDisabledNavigation.en-US.tsx"></demo>

### Hover Background

Supports `hoverable` (`false` by default). It adds padding and hover/active backgrounds without changing `underline`. Keyboard focus uses `:focus-visible` independently of `hoverable`.

Disabled or loading links remove `href` / `target` / `rel`, block clicks and leave the Tab order, including explicit `tabIndex`. `loading` takes precedence over `icon`, which updates dynamically.

<demo src="../example/demos/LinkHoverBackground.en-US.tsx"></demo>

## Content and presentation

### Icon

<demo src="../example/demos/LinkDecorativeIcons.en-US.tsx"></demo>

### Firefly palette

Primary, secondary and tertiary links use the same foreground roles as Button text/outline variants. The example uses a navy surface for bright primary/violet text and a light surface for light-mode secondary text, matching the Button examples.

<demo src="../example/demos/LinkThemeColors.en-US.tsx"></demo>

## Interaction and control

### Loading

<demo src="../example/demos/LinkReportDownload.en-US.tsx"></demo>
