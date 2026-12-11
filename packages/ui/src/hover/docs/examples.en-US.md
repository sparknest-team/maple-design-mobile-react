## Basic examples

### Style Binding

The style binding is performed when the pointer hovers over the bound element, and canceled when the pointer leaves.

<demo src="../example/demos/HoverStyleBinding.en-US.tsx"></demo>

## Interaction and control

### Function Binding

The function is triggered when the pointer hovers and leaves, and carries the current hover state.

<demo src="../example/demos/HoverFunctionBinding.en-US.tsx"></demo>

## Additional examples

### Hover and focus

Hover with the pointer and focus with the keyboard to see the two overlay states.

<demo src="../example/demos/HoverDemo.en-US.tsx"></demo>

### Replace a hover target

Hover over the preview and use the replacement button to switch the target. The hover state follows the current preview.

<demo src="../example/demos/HoverLifecycle.en-US.tsx"></demo>

### Override related CSS properties

Hover over the preview to apply both padding and paddingLeft. Change the base inset, then move the pointer away to see the new base style.

<demo src="../example/demos/HoverStyleOverrides.en-US.tsx"></demo>
