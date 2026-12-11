## Basic examples

### Basic Usage

<demo src="../example/demos/DialogDemo.en-US.tsx"></demo>

## Invocation and content

### Function Calls

<demo src="../example/demos/Service.en-US.tsx"></demo>

### Alert Dialog

<demo src="../example/demos/Alert.en-US.tsx"></demo>

### Confirm Box

<demo src="../example/demos/Confirm.en-US.tsx"></demo>

### Semantic Messages

<demo src="../example/demos/Messages.en-US.tsx"></demo>

### Close callbacks and errors

<demo src="../example/demos/DialogServiceNotification.en-US.tsx"></demo>

### Dialog Form

<demo src="../example/demos/Form.en-US.tsx"></demo>

### Programmatic dialog target

<demo src="../example/demos/DialogServiceContainer.en-US.tsx"></demo>

## Sizing and layout

### Dialog sizing and long content

<demo src="../example/demos/SizeComparison.en-US.tsx"></demo>

## Interaction and customization

### Dragging sessions

<demo src="../example/demos/Draggable.en-US.tsx"></demo>

### Change reading direction at runtime

<demo src="../example/demos/PortalDirection.en-US.tsx"></demo>

### Custom Footer

<demo src="../example/demos/Footer.en-US.tsx"></demo>

### Header and footer dividers

<demo src="../example/demos/Dividers.en-US.tsx"></demo>

### Custom Button Text

<demo src="../example/demos/Labels.en-US.tsx"></demo>

### Advanced Props

<demo src="../example/demos/Advanced.en-US.tsx"></demo>

## Async actions and closing

### Async Close

<demo src="../example/demos/AsyncClose.en-US.tsx"></demo>

### Before hooks and callback compatibility

<demo src="../example/demos/DialogGuardProtocol.en-US.tsx"></demo>

### Escape in a nested editor

Press Escape in the notes input. The editor keeps the dialog open while it owns Escape. Clear the checkbox and press Escape in the input again to run the guard and return focus to the opener.

<demo src="../example/demos/DialogEscapeFromEditor.en-US.tsx"></demo>

### Escape after accepting closure

Open the dialog, then dispatch two Escape events in one click. The dialog handles the first event and closes. The second event remains available to the rest of the page.

<demo src="../example/demos/DialogEscapeSequence.en-US.tsx"></demo>
