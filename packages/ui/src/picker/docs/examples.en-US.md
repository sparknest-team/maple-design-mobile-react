Two calling methods, function and component, are provided. It also supports cascade mode and can handle multi-level linkage.

## Basic examples

### Single column

Columns follow reading order, and selection indicators sit at logical end. Up/Down, wheels, disabled options and data order retain their existing meaning.

<demo src="../example/demos/SinglePicker.en-US.tsx"></demo>

## Selection modes and options

### Multiple columns

<demo src="../example/demos/MultiplePicker.en-US.tsx"></demo>

### Cascading columns

<demo src="../example/demos/CascadePicker.en-US.tsx"></demo>

### Region selection

<demo src="../example/demos/AreaPicker.en-US.tsx"></demo>

### Visible columns

<demo src="../example/demos/ColumnsCount.en-US.tsx"></demo>

### Labels and saved values

<demo src="../example/demos/ValueMapping.en-US.tsx"></demo>

## Interaction and invocation

### Disabled picker

While disabled, clicks, touch and keyboard input cannot change the selection. Enabling it resumes from the current model value.

<demo src="../example/demos/DisabledPicker.en-US.tsx"></demo>

### Two-way binding

<demo src="../example/demos/TwoWayBinding.en-US.tsx"></demo>

### Function call

Programmatic notification callbacks do not control task completion. Service selection/closing results settle independently of callback errors, and closing completion always releases the owned host. Exceptions still propagate through the caller or host error channel; returned Promises do not control loading or closing.

<demo src="../example/demos/FunctionCall.en-US.tsx"></demo>
