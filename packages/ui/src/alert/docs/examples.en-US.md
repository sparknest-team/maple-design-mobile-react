The five variants are `default` (filled), `standard` (tinted with a subtle border), `text`, `outline`, and `tonal` (tinted without a border).

## Basic examples

### Basic usage

<demo src="../example/demos/AlertBasic.en-US.tsx"></demo>

### Intro

Alerts display brief messages for the user without interrupting their use.

## Appearance and states

### Appearance configuration comparison

Standard, tonal, and outline alerts use primary text for the title and secondary text for the body. Filled alerts use light text, and text alerts use the status color. Status icons and outline borders use accent colors. Standard and tonal alerts use the same tinted backgrounds as Section. The content variable also sets the root inherited color, used by close icons and actions without an explicit color. `color` changes only the background; callers must also verify foreground contrast.

Choose a dimension to compare all its values side by side while keeping other settings and content identical. Omitting `variant` uses `standard`; `status` accepts `info` / `success` / `warning` / `danger` / `default`, showing an icon by default unless hidden with `showIcon={false}` or customized via `icon`.

<demo src="../example/demos/AlertAppearanceDemo.en-US.tsx"></demo>

## Content and presentation

### Title, alignment and banners

Compare title hierarchy, centered content, and page-wide banners. Actions and dismiss behavior have separate examples.

<demo src="../example/demos/AlertContent.en-US.tsx"></demo>

### Hide Icon

<demo src="../example/demos/AlertWithoutIcon.en-US.tsx"></demo>

### Action

<demo src="../example/demos/AlertAction.en-US.tsx"></demo>

### Message

<demo src="../example/demos/AlertMessage.en-US.tsx"></demo>

## Customization and slots

### Custom Icon

<demo src="../example/demos/AlertIcon.en-US.tsx"></demo>

## Interaction and control

### Dismiss controls and custom icons

Operate the default and custom dismiss controls to compare the same dismissal behavior. Activate Close with a click, Space, or Enter: `onClose` fires once when closing starts, and `onClosed` fires after the leave transition finishes. This demo retains the instance to count both events and reopens with a fresh `key`.

The close control uses the shared `common.close` locale key from LocaleProvider, while `closeIcon` replaces only the graphic. `elevation` accepts booleans or numbers (such as `elevation={4}`).

<demo src="../example/demos/AlertDismiss.en-US.tsx"></demo>
