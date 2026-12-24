An action sheet pops up to give the user the ability to select options.
`ActionSheet` supports service and component calls. The service mounts to `document.body`; the component uses its host application context and `popupContainer`.
The function returns a `Promise` resolving to the selected `action`, or `'close'` when dismissed.

## Basic examples

### Function call

<demo src="../example/demos/ActionSheetService.en-US.tsx"></demo>

## Declarative usage and state

### Component Call

When an action is selected, `closeOnClickAction` requests an `open` update via `onOpenChange`. A controlled parent that keeps `open={true}` keeps the sheet open. Without `open`, `defaultOpen` initializes internal state.

Default actions use native buttons; disabled actions cannot be focused or selected. The `title` prop names the dialog unless an explicit `aria-label` or `aria-labelledby` overrides it. The visible cancel button requests closure through the close guard.

<demo src="../example/demos/ActionSheetExamples.en-US.tsx"></demo>
