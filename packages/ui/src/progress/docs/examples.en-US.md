Displays determinate or indeterminate task progress.

## Basic examples

### Basic usage

<demo src="../example/demos/ProgressBasicLine.en-US.tsx"></demo>

## Appearance and states

### Progress sizes and states

Compare sizes and semantic states independently of circular, stepped and indeterminate models.

Linear progress grows from inline start, and active/indeterminate animation follows reading direction. Percentages, numeric values and ring angles do not reverse. Reduced-motion preferences still apply.

<demo src="../example/demos/ProgressSizesAndStates.en-US.tsx"></demo>

## Content and presentation

### Circular progress

Determinate circular `success`/`danger` states show completion/failure icons, including `xs`. The `text` prop overrides these; ARIA numeric values remain.

<demo src="../example/demos/ProgressDemo.en-US.tsx"></demo>

### Stepped progress

<demo src="../example/demos/ProgressSteps.en-US.tsx"></demo>

### Indeterminate progress and animation

<demo src="../example/demos/ProgressLoop.en-US.tsx"></demo>

### Gradients, starting angle, hidden track, and text

<demo src="../example/demos/ProgressCustomColors.en-US.tsx"></demo>

### More styles and indeterminate progress

<demo src="../example/demos/ProgressLineStyles.en-US.tsx"></demo>

<demo src="../example/demos/ProgressIndeterminateLine.en-US.tsx"></demo>
