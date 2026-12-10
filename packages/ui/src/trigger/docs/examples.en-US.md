## Basic examples

### Basic usage

Switch between click and context menu to compare element and pointer anchoring.

<demo src="../example/demos/TriggerDemo.en-US.tsx"></demo>

## Layout and arrangement

### Placement and arrow

Choose placement and arrow, and inspect start and end in RTL.

<demo src="../example/demos/TriggerPlacement.en-US.tsx"></demo>

## Interaction and control

### Controlled state and offset

Choose whether to accept close requests and use the instance to close the popup.

<demo src="../example/demos/TriggerControlled.en-US.tsx"></demo>

## Additional examples

### Observe a reference size change

Change the reference width. The popup follows the new width and the counter records the size notification.

<demo src="../example/demos/TriggerReferenceResize.en-US.tsx"></demo>

### Keep focus when moving a popup

Focus Edit note to open the popup. Edit the text and press Alt+Down Arrow to move it between containers. Focus and the draft stay in place. Focus Leave the editor to close the popup.

<demo src="../example/demos/TriggerFocusMove.en-US.tsx"></demo>

### Switch and focus the reference

Read and focus the new reference in the same event handler that updates it. Resetting restores the original trigger element.

<demo src="../example/demos/TriggerRetarget.en-US.tsx"></demo>
