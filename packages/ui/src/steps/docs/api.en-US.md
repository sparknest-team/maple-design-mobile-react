## Steps API

Import `Steps` (with `Steps.Step`), named export `Step`, and types `StepsProps`, `StepProps`, `StepsInstance`, `StepInstance` from `@maple-design/ui-react/steps`, and load its stylesheet from `@maple-design/ui-react/steps/style`.

### Steps Props

Step indices are 1-based. When `changeable` is enabled, arrow keys move focus among enabled steps, Home and End jump to the first and last enabled steps, and Enter or Space selects the focused step. `Steps`'s `ref` (typed as `StepsInstance`) points to the root `HTMLDivElement`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `modelValue` | `number` | `undefined` | Controlled active step index (1-based). |
| `defaultValue` | `number` | `1` | Initial active step index in uncontrolled mode (1-based). |
| `type` | `'default' \| 'arrow' \| 'dot' \| 'navigation'` | `'default'` | Visual step style; `'arrow'` and `'navigation'` remain horizontal. |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Layout axis (`'default'` and `'dot'` support `'vertical'`). |
| `contentPlacement` | `'right' \| 'bottom'` | `'bottom'` | Placement of step text relative to the step indicator (`'vertical'`, `'arrow'`, and `'navigation'` remain `'right'`). |
| `size` | `'sm' \| 'md'` | `'md'` | Step density scale. |
| `status` | `'wait' \| 'process' \| 'finish' \| 'error'` | `'process'` | Status of the current step (preceding steps default to `'finish'` and following steps to `'wait'`). |
| `showLine` | `boolean` | `true` | Shows connector lines between steps. |
| `changeable` | `boolean` | `false` | Enables interactive step selection by pointer and keyboard. |

### Steps Render Props

Render functions receive `StepScope` (`{ index, status, active, disabled }`).

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Declarative `Steps.Step` (or `Step`) items. |
| `finishIcon` | `ReactNode \| ((scope: { index: number; status: StepStatus; active: boolean; disabled: boolean }) => ReactNode)` | Custom icon for completed (`'finish'`) steps. |
| `errorIcon` | `ReactNode \| ((scope: { index: number; status: StepStatus; active: boolean; disabled: boolean }) => ReactNode)` | Custom icon for `'error'` steps. |

### Steps Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(current: number) => void` | First callback invoked with the newly selected 1-based step index. |
| `onChange` | `(current: number, previous: number, event: Event) => void` | Invoked after `onValueChange` with the next step, previous step and originating event. |

### Step Props

Declarative `Steps.Step` (or `Step`) configures an individual step. Its `ref` (typed as `StepInstance`) points to `HTMLDivElement`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `status` | `'wait' \| 'process' \| 'finish' \| 'error'` | - | Overrides the status derived from the parent `Steps`. |
| `disabled` | `boolean` | `false` | Disables selecting or focusing this step when `changeable` is enabled. |

### Step Render Props

Render functions receive `{ index: number; status: StepStatus; active: boolean; disabled: boolean }`.

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `title` | `ReactNode \| ((scope: StepScope) => ReactNode)` | Step heading content. |
| `description` | `ReactNode \| ((scope: StepScope) => ReactNode)` | Supporting step description. |
| `children` | `ReactNode \| ((scope: StepScope) => ReactNode)` | Supplementary step body content. |
| `icon` | `ReactNode \| ((scope: StepScope) => ReactNode)` | Replaces the icon inside the step indicator. |
| `node` | `ReactNode \| ((scope: StepScope) => ReactNode)` | Replaces the entire step indicator node. |
