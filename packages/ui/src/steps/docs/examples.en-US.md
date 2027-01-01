Steps is a navigation bar that guides users through the steps of a task. Progress is controlled by `value`, counted from **0** (default numbered badges still display 1-based numbers).

## Basic examples

### Basic Usage

<demo src="../example/demos/StepsBasic.en-US.tsx"></demo>

## Appearance and states

### Appearance combinations

Use this example for the current state of a multi-step flow. Adjust status, size and compare the component with the same data. Keep the content unchanged while comparing the available settings.

<demo src="../example/demos/StepsAppearance.en-US.tsx"></demo>

### Step types and states

All four types share one current-step and status model. Click a step or select 0–2, then choose wait, process, finish or error: default, arrow, dot and navigation update together. Status changes the current node's semantic state without changing its index. Titles and descriptions follow the page language to fit the phone preview.

<details>
<summary>Configuration details and limits</summary>

#### Appearance types

`type` selects `default`, `arrow`, `dot` or `navigation`. It controls appearance; `status` controls workflow progress. Arrow and navigation types are horizontal only. Change the current step to compare all four types. Existing `type` remains supported.

#### Error Status

</details>

contentPlacement shares side vocabulary and spelling, not an identical set across all components. Steps implements only right/bottom; dot and navigation variants have derived rules. Unsupported sides are not added for naming uniformity.

<demo src="../example/demos/StepsDemo.en-US.tsx"></demo>

## Layout and arrangement

### Vertical Mode

<demo src="../example/demos/StepsVertical.en-US.tsx"></demo>

## Interaction and control

### Changeable

The current step uses a zero-based index. A step with error status can still be current.

<demo src="../example/demos/StepsControlledNavigation.en-US.tsx"></demo>
