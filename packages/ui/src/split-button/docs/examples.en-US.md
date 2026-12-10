## Basic examples

### Basic usage

The main button publishes; the arrow opens related actions. Options have stable values and include a disabled action.

<demo src="../example/demos/SplitButtonDemo.en-US.tsx"></demo>

## Appearance and states

### Variants

Compare default, outline, tonal and text variants.

<demo src="../example/demos/SplitButtonVariants.en-US.tsx"></demo>

### Disabled states

Compare disabling the whole group, only the main button and only the menu button. Overall disabled cannot be overridden by disabled: false on either child.

<demo src="../example/demos/SplitButtonDisabledActions.en-US.tsx"></demo>

### Appearance configuration comparison

Choose a dimension to compare all its values side by side while keeping other settings and content identical.

<demo src="../example/demos/SplitButtonAppearance.en-US.tsx"></demo>

## Content and presentation

### Popup and repeated selection

Use bottom-start, an 8px vertical offset and a 160px maximum height. With hideOnSelect=false, repeated selections keep the menu open and display the latest value.

<demo src="../example/demos/SplitButtonRepeatSelection.en-US.tsx"></demo>

## Customization and slots

### Custom icon

Rotate the arrow icon using the open parameter.

<demo src="../example/demos/SplitButtonCustomIcon.en-US.tsx"></demo>

## Interaction and control

### Controlled menu

Use open and onOpenChange to synchronize external controls, the trigger and selection-driven closing.

<demo src="../example/demos/SplitButtonControlledMenu.en-US.tsx"></demo>

## Async and dynamic data

### Async action

<demo src="../example/demos/SplitButtonAsyncAction.en-US.tsx"></demo>

## Additional examples

### Enable a menu after saving its open command

Save the open command while the menu is disabled. Running it keeps the menu closed. Enable the menu and run the same command to open it.

<demo src="../example/demos/SplitButtonRetainedOpen.en-US.tsx"></demo>
