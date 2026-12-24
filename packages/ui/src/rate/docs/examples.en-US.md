Used to rate things.

## Basic examples

### Basic Usage

<demo src="../example/demos/RateDemo.en-US.tsx"></demo>

## Appearance and states

### Appearance configuration comparison

Choose a dimension to compare all its values side by side while keeping other settings and content identical.

<demo src="../example/demos/Appearance.en-US.tsx"></demo>

### Disabled And Readonly

The `disabled` property sets the score to the no-click state, and `disabledColor` sets the icon color when disabled.
The score is set to read-only via the `readOnly` property.

<demo src="../example/demos/RateAppearanceStates.en-US.tsx"></demo>

## Content and presentation

### Customize Rating Icon Size And Gap

Use the `size` property to set the size of the score icon.
Set the interval between scores via the `gap` property.

<demo src="../example/demos/RateIconSpacing.en-US.tsx"></demo>

### Allow Half Rating

The `allowHalf` attribute is used to set the rating to semi selective, and the `halfIcon` attribute is used to set the style of semi selective.

<demo src="../example/demos/RateHalfPoint.en-US.tsx"></demo>

### Rating count and clearing

Compare rating totals and clearing the current selection, separately from half steps, keyboards and controlled values.

<details>
<summary>Configuration details and limits</summary>

#### Can Be Cleared

The `clearable` property allows users to clear score.

#### Customize Total Rating

Set the total rating through the `count` attribute.

</details>

<demo src="../example/demos/RateCountAndClear.en-US.tsx"></demo>

### Sizes and symbols

<demo src="../example/demos/RateSizesAndGrading.en-US.tsx"></demo>

## Customization and slots

### Customize Rating Icon Style

Set the selected and unselected icons through the `icon` and `emptyIcon` properties.
Set the selected and unselected colors through the `color` and `emptyColor` properties.

<demo src="../example/demos/RateAppearanceDemo.en-US.tsx"></demo>

## Interaction and control

### Interaction states

Use this example for rating feedback. Adjust disabled, read-only and compare the component with the same data. The controls remain available to restore editing; error appearance alone does not run validation.

<demo src="../example/demos/RateStateLab.en-US.tsx"></demo>

### Listen Event

Other interaction logic is completed by calling the `onChange` event.

> For form validation of the rate, please use the [FormItem component](/en-US/components/form).

<demo src="../example/demos/RateChangeLog.en-US.tsx"></demo>

### Keyboard and state

<demo src="../example/demos/RateDirectionAndFocus.en-US.tsx"></demo>
