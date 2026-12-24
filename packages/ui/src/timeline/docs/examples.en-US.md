Present events in chronological order.

## Basic examples

### Basic usage

- `reverse`: Whether reverse order

<demo src="../example/demos/TimelineDemo.en-US.tsx"></demo>

## Appearance and states

### Type

Preview configuration: `label="2017-03-10"`, `lineType="dashed"`, `label="2018-05-12"`.

<demo src="../example/demos/LineTypes.en-US.tsx"></demo>

## Layout and arrangement

### Timeline direction and labels

Compare orientation, sequence and label placement independently of pending states and custom nodes.

<details>
<summary>Configuration details and limits</summary>

#### Vertical timeline

Vertical timeline axis.

#### Horizontal timeline

Use `orientation="horizontal"` to display a horizontal timeline.

#### Label placement

Use `labelPosition` to control where label text appears.

</details>

<demo src="../example/demos/Layout.en-US.tsx"></demo>

## Content and presentation

### Pending

When an activity is still in progress, append a pending item and customize its indicator with `dot`.

<demo src="../example/demos/Pending.en-US.tsx"></demo>

### Mode

- `mode`: The display mode of Timeline

<demo src="../example/demos/Modes.en-US.tsx"></demo>

## Customization and slots

### Icon

Customize item content with inline status icons and `dotColor`.

<demo src="../example/demos/Icons.en-US.tsx"></demo>

### Dot

Use `dotColor` and `dotType` to style nodes, or pass custom elements to `dot`.

<demo src="../example/demos/Dots.en-US.tsx"></demo>

### Custom

Pass custom elements such as `MpTag` to `label`.

<demo src="../example/demos/Labels.en-US.tsx"></demo>
