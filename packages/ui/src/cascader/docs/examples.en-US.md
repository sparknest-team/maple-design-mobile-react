Choose from a hierarchy such as regions or departments.

## Basic examples

### Save the full path

Select West Lake District to see the province, city and district codes in the bound value.

<demo src="../example/demos/SelectionModes.en-US.tsx"></demo>

## Appearance and states

### Field appearance

<demo src="../example/demos/FieldAppearance.en-US.tsx"></demo>

## Selection modes and paths

### Multiple selection and confirmation

Use the checkbox to select an item and its label to open the next level. In a multiple-selection popup, confirm to save or cancel to keep the previous value.

<demo src="../example/demos/RegionMultiple.en-US.tsx"></demo>

### Save the leaf value

The bound value holds the final code. Enable `pathMode` if different branches can contain the same code.

<demo src="../example/demos/RegionLeafValue.en-US.tsx"></demo>

## Search and presentation

### Search along a path

Search matches labels along each path. Set `searchFields={['label', 'value']}` to search both labels and codes.

<demo src="../example/demos/CaseSensitiveSearch.en-US.tsx"></demo>

### Standalone selection panel

Embed the options directly in the page. Switch the selection and path modes to compare the bound values.

<demo src="../example/demos/PanelReview.en-US.tsx"></demo>

## Interaction and control

### Disabled, read-only and error states

<demo src="../example/demos/FieldStates.en-US.tsx"></demo>

## Configuration and composition

### Position the popup

Use `triggerProps` for placement and offset, and `open` with `onOpenChange` to control visibility.

<demo src="../example/demos/PopupControl.en-US.tsx"></demo>

### Open from the icon

Limit opening to the icon when users need to select and copy the field text.

After opening, press Down to enter the options. Use Up and Down to move, Left and Right to navigate levels in reading order, Space to select and Tab to leave. In the search box, Left and Right move the caret. Buttons and links inside a custom option remain independently operable.

When using search in Shadow DOM, set `popupContainer={false}` to render the popup in the same root as the input for `aria-controls` and single-search `aria-activedescendant`.

<demo src="../example/demos/OpenTriggerTarget.en-US.tsx"></demo>

## Async loading and value resolution

### Load children on demand

Call `done(children)` when children arrive. On failure call `done()` so the user can expand the group to retry.

<demo src="../example/demos/load-more.en-US.tsx"></demo>

### Display device names for saved IDs

Load the options after setting the saved path. Map the label, ID and children from the response with `fieldNames`.

<demo src="../example/demos/async-devices.en-US.tsx"></demo>
