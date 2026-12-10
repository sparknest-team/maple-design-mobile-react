## Basic examples

### Basic usage

Choose an option, then clear the selection.

<demo src="../example/demos/BasicSelection.en-US.tsx"></demo>

## Appearance and states

### Appearance configuration comparison

<demo src="../example/demos/AppearanceStates.en-US.tsx"></demo>

### Control sizes

Compare five control sizes and three variants, then clear and restore selected values to compare single-line tags.

<demo src="../../field-decorator/example/demos/ControlSizes.en-US.tsx"></demo>

## Selection modes and options

### Multiple selection

Compare two ways to present multiple selections.

<demo src="../example/demos/MultipleSelection.en-US.tsx"></demo>

### Option groups and selection

Choose delivery stops from a group of route options.

<demo src="../example/demos/SelectDemo.en-US.tsx"></demo>

### Single-selection confirmation

Compare selecting immediately with saving the selection after confirmation.

<demo src="../example/demos/SelectSingleConfirmation.en-US.tsx"></demo>

### Identical labels, distinct values

Remove the second selected device to remove ID 2 and keep ID 1.

<demo src="../example/demos/SelectDistinctValues.en-US.tsx"></demo>

### Label and value

<demo src="../example/demos/SelectValueMapping.en-US.tsx"></demo>

### Option data

<demo src="../example/demos/SelectOptionData.en-US.tsx"></demo>

### Custom field names

<demo src="../example/demos/SelectFieldNames.en-US.tsx"></demo>

### Allow Create

Type a collection name that is missing from the list and select the generated option. The original catalog remains available for subsequent searches.

<demo src="../example/demos/SelectCreateOption.en-US.tsx"></demo>

### Fallback Option

The saved route can be absent from the current option page. Supply its label separately and decide whether that extra option appears in the menu.

<demo src="../example/demos/SelectFallbackOption.en-US.tsx"></demo>

### Group spacing

Open the menu to compare group title spacing and the starting alignment of labels.

<demo src="../example/demos/SelectGroupSpacing.en-US.tsx"></demo>

## Search and filtering

### Child component options

<demo src="../example/demos/SelectChildOptions.en-US.tsx"></demo>

### Clear a filtered draft

Search for Harbor and clear the draft. The search text clears and the reserved depot stays selected. Confirm to save the remaining depot.

<demo src="../example/demos/ClearDraftSearch.en-US.tsx"></demo>

### Retaining a query

Switch between direct and popup editing to compare what happens to the query when you close and reopen the editor.

<demo src="../example/demos/RetainedQuery.en-US.tsx"></demo>

### Searching with an input method

Enter 上海 in the field or dialog and confirm the input method candidate before selecting a pickup location.

<demo src="../example/demos/PickupSearch.en-US.tsx"></demo>

### Search Matching

Change the matching fields and case sensitivity, then search for Apple, apple, or USER_A. In popup editing, use **Clear search** beside the input to show all options while preserving the selection.

<demo src="../example/demos/SelectSearchMatching.en-US.tsx"></demo>

### Virtual list and scrolling

Open the 240-stop list and press End to navigate to the last option. The footer reports scroll and bottom events.

<demo src="../example/demos/SelectVirtualScroll.en-US.tsx"></demo>

## Content and dropdown customization

### Custom icons

<demo src="../example/demos/SelectCustomIcons.en-US.tsx"></demo>

### Picker popup

<demo src="../example/demos/SelectPickerPopup.en-US.tsx"></demo>

### List popup

<demo src="../example/demos/SelectListPopup.en-US.tsx"></demo>

### Custom selected content

Use a summary to display the current selection.

<demo src="../example/demos/SelectedSummary.en-US.tsx"></demo>

### Tag properties

Give selected tags semantic colors. A protected tag stays selected when you press Backspace, and a count represents folded tags.

<demo src="../example/demos/SelectTagOptions.en-US.tsx"></demo>

### Menu header and footer

Enter a search with no matches, then switch whether the header and footer stay visible.

<demo src="../example/demos/SelectMenuRegions.en-US.tsx"></demo>

### Selection and popup slots

<demo src="../example/demos/SelectPresentationSlots.en-US.tsx"></demo>

### External option actions

Open the list to view North shop hours from a button outside it. Return to the field to choose a pickup location with the arrow keys and Enter.

<demo src="../example/demos/ExternalOptionAction.en-US.tsx"></demo>

## Value model and linked fields

### Clear the selection

<demo src="../example/demos/SelectClearIcons.en-US.tsx"></demo>

### Candidate highlighting and form data flow

<demo src="../example/demos/SelectSelectionDataFlow.en-US.tsx"></demo>

### Empty recognition and clear output

Clear each selector and compare the resulting model values.

<demo src="../example/demos/SelectEmptyValues.en-US.tsx"></demo>

### Clear a required selection

<demo src="../example/demos/RequiredPopupClear.en-US.tsx"></demo>

### Linked selections

Choose a region, then select a depot in that region. Changing regions clears the saved depot so the model always belongs to the active candidate list.

<demo src="../example/demos/SelectLinkedFields.en-US.tsx"></demo>

### Interactive states

<demo src="../example/demos/SelectFieldStates.en-US.tsx"></demo>

### Interaction state comparison

Open the direct menu, then disable the field or make it read-only. The menu closes and waits for explicit activation after editing is restored.

<demo src="../example/demos/SelectInteractionGuard.en-US.tsx"></demo>

## Async data and search

### Loading

Toggle loading to compare the default indicator, loading line, and multiple selection.

<demo src="../example/demos/LoadingIndicator.en-US.tsx"></demo>

### Async options and refresh

Check the selected label during a failed request and after refreshing.

<demo src="../example/demos/SelectFocusAndRefresh.en-US.tsx"></demo>

### Remote search and cancellation

Compare queries canceled on close with the query sent again on refresh.

<demo src="../example/demos/SelectSearchCancellation.en-US.tsx"></demo>

### Async device labels

Load the devices to resolve the saved ID to a name. Select up to three devices.

<demo src="../example/demos/SelectAsyncDevices.en-US.tsx"></demo>

### Load options on initialization and search

<demo src="../example/demos/SelectRequestOptions.en-US.tsx"></demo>

### Replacing an asynchronous source

Switch catalogs or supply an empty array, then resolve the older request to verify that only the current source provides options.

<demo src="../example/demos/SelectAsyncReplacement.en-US.tsx"></demo>

### Shared asynchronous data source

<demo src="../example/demos/SelectSharedSource.en-US.tsx"></demo>

### Sharing a loaded option array

The parent loads one catalog for both fields and passes the same array and loading state to each Select.

<demo src="../example/demos/SelectSharedDevices.en-US.tsx"></demo>

## Configuration and lifecycle

### Copying and editing

<demo src="../example/demos/SelectOpenTarget.en-US.tsx"></demo>

### Custom trigger

Open the list with an application-defined button.

<demo src="../example/demos/CustomTrigger.en-US.tsx"></demo>

### Typed passthrough configuration

<demo src="../example/demos/SelectPlacementComparison.en-US.tsx"></demo>

### Popup configuration and precedence

Use the external button to control visibility. The nested settings position the 272 px menu above the narrow field. Switch the checkbox to compare mounting targets.

<demo src="../example/demos/SelectPassthrough.en-US.tsx"></demo>

### Interaction Scheduling Lifecycle

<demo src="../example/demos/SelectMenuLifecycle.en-US.tsx"></demo>

### Navigation lifecycle

Open the list and move the highlight with the arrow keys. Close or deactivate the field, then reopen it to verify that the list returns to the saved stop.

<demo src="../example/demos/SelectSchedulerLifecycle.en-US.tsx"></demo>

### Thumb drag lifecycle

<demo src="../example/demos/SelectThumbLifecycle.en-US.tsx"></demo>

### Deactivating and remounting a scrolled menu

<demo src="../example/demos/SelectScrollbarLifecycle.en-US.tsx"></demo>

### Scroll position and event counters

Use the wheel or drag the thumb to scroll. To close during a drag, focus the field, press Enter to open, then drag the thumb and press Escape while holding the pointer. Reopen the list to inspect its scroll position and counters.

<demo src="../example/demos/SelectScrollLifecycle.en-US.tsx"></demo>
