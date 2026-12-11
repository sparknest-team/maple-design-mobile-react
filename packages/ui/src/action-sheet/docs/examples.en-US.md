## Basic examples

### Function call

Try the basic sheet, a custom title, a disabled option, keeping the sheet open after selection, and custom option colors. Selecting an item shows a message.

<demo src="../example/demos/ActionSheetService.en-US.tsx"></demo>

## Declarative usage and state control

### Component usage

<demo src="../example/demos/ActionSheetExamples.en-US.tsx"></demo>

### Controlled selection

Saving a draft leaves the sheet open. Publishing is disabled. Use the cancel button to close.

<demo src="../example/demos/ActionSheetControlled.en-US.tsx"></demo>

### Sharing menu

Open the same sharing options through the component or the service. The selected action appears below.

<demo src="../example/demos/ShareOptionsDemo.en-US.tsx"></demo>

## Swipe down on the title

### Guarded swipe dismissal

Drag the title down by more than 60px. The guard rejects the first close and allows the next attempt.

<demo src="../example/demos/ActionSheetSwipe.en-US.tsx"></demo>
