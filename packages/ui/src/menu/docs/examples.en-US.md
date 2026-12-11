## Basic examples

### Overflow actions

<demo src="../example/demos/MenuDemo.en-US.tsx"></demo>

## Appearance and states

### Disabled state

<demo src="../example/demos/DisabledMenuActions.en-US.tsx"></demo>

## Options and hierarchy

### Groups, submenus and option content

<demo src="../example/demos/FileActionGroups.en-US.tsx"></demo>

### Selection and visual emphasis

<demo src="../example/demos/RenderActiveMenuChoice.en-US.tsx"></demo>

### Option values

<demo src="../example/demos/FalsyMenuValues.en-US.tsx"></demo>

## Triggers and positioning

### Context menu

<demo src="../example/demos/ContextFileActions.en-US.tsx"></demo>

### With SplitButton

<demo src="../example/demos/MenuWithSplitAction.en-US.tsx"></demo>

### Trigger

<demo src="../example/demos/ChooseMenuTrigger.en-US.tsx"></demo>

### Placement

<demo src="../example/demos/PlaceFileMenu.en-US.tsx"></demo>

### Positioning strategy

<demo src="../example/demos/FixedFileMenu.en-US.tsx"></demo>

### Popup max height

<demo src="../example/demos/NestedMenuHeight.en-US.tsx"></demo>

### Switching triggers

<demo src="../example/demos/SwitchMenuReference.en-US.tsx"></demo>

## State and content customization

### Selected value and select event

<demo src="../example/demos/SelectedFileFormat.en-US.tsx"></demo>

### Controlled open state

<demo src="../example/demos/ControlledFileMenu.en-US.tsx"></demo>

### Footer

Save the menu instance before opening File actions. Read its open state in the footer, then close the menu and read its state again with the external button.

<demo src="../example/demos/FileMenuFooter.en-US.tsx"></demo>

### Cancel a menu selection

Open the menu and try to archive. The option stays available until the action is allowed. Then selecting it updates the model and closes the menu.

<demo src="../example/demos/MenuSelectionGuard.en-US.tsx"></demo>
