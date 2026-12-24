FieldDecorator is the display shell for Input, Textarea, Select, and date/time controls, responsible for borders, sizes, floating hints, prefixes/suffixes, and the clear button without managing input values, form validation, or popup visibility.

## Basic examples

### Basic usage

<demo src="../example/demos/ControlSizes.en-US.tsx"></demo>

## Appearance and states

### Appearance configuration comparison

Choose a dimension to compare all its values side by side while keeping other settings and content identical.

<demo src="../example/demos/Appearance.en-US.tsx"></demo>

## Loading and waiting

### Shared field loading

Changing `tag` rebinds size observation to the current root and content nodes. Unmounting releases observation and queued measurements; a frame from an earlier root cannot change current layout.

<demo src="../example/demos/FieldDecoratorLoading.en-US.tsx"></demo>
