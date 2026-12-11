## Basic examples

### Basic usage

When you click the index bar, it will automatically jump to the corresponding `IndexAnchor` anchor position.

<demo src="../example/demos/IndexBarDemo.en-US.tsx"></demo>

## Lifecycle and boundaries

### Deactivation, disposal and retained commands

Keep an instance, rename an anchor and jump to it. After unmount, the old instance stays idle.

<demo src="../example/demos/IndexBarLifecycle.en-US.tsx"></demo>

### Restore the active index

Choose B, hide the directory and show it again. The directory returns to B. The click and change counts stay the same. This example uses React 19.2 Activity.

<demo src="../example/demos/IndexBarRestore.en-US.tsx"></demo>

## Reading direction

### Reading end

Toggle RTL to move the index to the reading end while preserving letter order.

<demo src="../example/demos/IndexBarDirection.en-US.tsx"></demo>
