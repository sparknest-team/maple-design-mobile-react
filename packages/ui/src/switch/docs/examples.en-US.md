The same scenarios, parameters and interactions as Cedar. Only component prefixes differ; themes and site shells remain independent.

## Basic examples

### Controlled and default value

<demo src="../example/demos/SwitchDemo.en-US.tsx"></demo>

## Appearance and states

### Appearance configuration comparison

Choose a dimension to compare all its values side by side while keeping other settings and content identical. Change the other settings to inspect combinations; input specimens share one model.

<details>
<summary>Configuration details and limits</summary>

#### Appearance combinations

Use this example for settings that take effect immediately. Adjust variant, size and compare the component with the same data. Keep the content unchanged while comparing the available settings.

</details>

<demo src="../example/demos/Appearance.en-US.tsx"></demo>

## Customization and slots

### Custom colors

<demo src="../example/demos/CustomColor.en-US.tsx"></demo>

### Custom text

Switch inherits source dir: its unchecked handle starts at inline start and moves toward inline end when checked. Space/Enter still toggle. Direction changes do not modify values; disabled, readonly and loading states block commits.

<demo src="../example/demos/CustomText.en-US.tsx"></demo>

### Custom icons

<demo src="../example/demos/CustomIcon.en-US.tsx"></demo>

### Ripple and handle elevation

<demo src="../example/demos/HandleElevation.en-US.tsx"></demo>

## Interaction and control

### Interaction state comparison

A switch inherits disabled from its FormItem or Form. Set `disabled={false}` on an individual switch to keep it available.

Toggle disabled, read-only and error states, then interact with the same instance. Recovery controls remain outside the target; error appearance alone does not validate data.

<details>
<summary>Configuration details and limits</summary>

#### Interaction states

Use this example for settings that take effect immediately. Adjust disabled, read-only and compare the component with the same data. The controls remain available to restore editing; error appearance alone does not run validation.

</details>

<demo src="../example/demos/InteractionStates.en-US.tsx"></demo>

### Loading

<demo src="../example/demos/LoadingStates.en-US.tsx"></demo>

### Focus and event order

<demo src="../example/demos/Events.en-US.tsx"></demo>

### Custom values and events

<demo src="../example/demos/StringValue.en-US.tsx"></demo>

## Async and dynamic data

### Async allow, deny and rejection

Return a boolean or promise from `beforeChange` to accept or reject the toggle. While waiting, the switch shows loading, sets `aria-busy` and ignores repeated clicks.

<demo src="../example/demos/AsyncGuard.en-US.tsx"></demo>
