## Select a region

### Save the full path

Select West Lake District to see the province, city and district codes in the bound value.

<demo src="../example/demos/SelectionModes.en-US.tsx"></demo>

### Save the leaf value

The bound value holds the final code. Enable `path-mode` if different branches can contain the same code.

<demo src="../example/demos/RegionLeafValue.en-US.tsx"></demo>

### Multiple selection and confirmation

Use the checkbox to select an item and its label to open the next level. In a multiple-selection popup, confirm to save or cancel to keep the previous value.

<demo src="../example/demos/RegionMultiple.en-US.tsx"></demo>

### Confirm the same saved paths

Deselect North district, select it again, and confirm. The same paths stay saved and the save counter stays at zero.

<demo src="../example/demos/PickupRouteDraft.en-US.tsx"></demo>

### Strict branch selection

Select a parent to check its available leaves. Enable strict mode and check the same parent to save only its own value.

<demo src="../example/demos/StrictBranchSelection.en-US.tsx"></demo>

### Manage selected paths

Open the selection count to review, remove, or clear draft paths. Clearing keeps the disabled quay selected. The first confirmation simulates a failed save and leaves the draft available for retry.

<demo src="../example/demos/ManageSelectedPaths.en-US.tsx"></demo>


## Appearance and states

### Field appearance

<demo src="../example/demos/FieldAppearance.en-US.tsx"></demo>

## Search and editing

### Search along a path

Search matches labels along each path. Set `searchFields={["label", "value"]}` to search both labels and codes.

<demo src="../example/demos/CaseSensitiveSearch.en-US.tsx"></demo>

### Search with an input method

<demo src="../example/demos/SearchComposition.en-US.tsx"></demo>

### Open from the icon only

Limit opening to the icon when users need to select and copy the field text.

After opening, press Down to enter the options. Use Up and Down to move, Left and Right to navigate levels in reading order, Space to select and Tab to leave. In the search box, Left and Right move the caret. Buttons and links inside a custom option remain independently operable.

When using search in Shadow DOM, set `popupContainer={false}` to render the popup in the same root as the input for `aria-controls` and single-search `aria-activedescendant`.

<demo src="../example/demos/OpenTriggerTarget.en-US.tsx"></demo>

### Loading feedback on the editor trigger

<demo src="../example/demos/PopupReferenceLoading.en-US.tsx"></demo>

### Disabled, read-only, and error states

<demo src="../example/demos/FieldStates.en-US.tsx"></demo>

### Control popup placement

Use `triggerProps` for placement and offset, and `open / onOpenChange` to control visibility.

<demo src="../example/demos/PopupControl.en-US.tsx"></demo>

## Async data and standalone panels

### Load children on demand

<demo src="../example/demos/load-more.en-US.tsx"></demo>

### Display device names for saved IDs

<demo src="../example/demos/async-devices.en-US.tsx"></demo>

### Open a selection panel from a custom button

<demo src="../example/demos/CascaderInlineMenu.en-US.tsx"></demo>

### Standalone selection panel

Use the panel on its own. Switch multiple selection and path mode to see how the bound value changes.

<demo src="../example/demos/PanelReview.en-US.tsx"></demo>

### Standalone virtual selection panel

Focus the first item and press Arrow Up to wrap to the last option. Press it again to skip the disabled Zone 58. Try multiple selection, full paths, or expanding the on-demand zone.

<demo src="../example/demos/VirtualPanel.en-US.tsx"></demo>

### Replace a loading branch

Open Port, then open Original berth to start loading. Replace the option and open Replacement berth. Complete the old request before the current one. Only the current child appears.

<demo src="../example/demos/ChildSourceReplacement.en-US.tsx"></demo>
