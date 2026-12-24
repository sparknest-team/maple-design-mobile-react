Start with keyword submission, then field models, then controlled history and presentation. Requests stay in application code.

### Intro

Search is used to enter keywords and trigger queries in lists, result pages, or top toolbars. It includes a search icon, clear button, and optional cancel action.

`emptyValue` defines the output of an existing clear action. Omission preserves the component fallback; supported types remain component-specific. It does not change `emptyValues` recognition or Form reset defaults.

## Basic examples

### Basic Usage

<demo src="../example/demos/KeywordSearch.en-US.tsx"></demo>

## Appearance and states

### Appearance configuration comparison

Choose a dimension to compare all its values side by side while keeping other settings and content identical.

<demo src="../example/demos/Appearance.en-US.tsx"></demo>

### Search Shape

<demo src="../example/demos/SearchShapes.en-US.tsx"></demo>

## Data and options

### Search Button

<demo src="../example/demos/TicketSearchButton.en-US.tsx"></demo>

### Field Select

<demo src="../example/demos/TicketSearchFields.en-US.tsx"></demo>

### Search History

Persistence is application-owned; save `result.recentSearches` from the `onSearch` callback when needed.

<demo src="../example/demos/SavedTicketQueries.en-US.tsx"></demo>

## Customization and slots

### History presentation and slots

<demo src="../example/demos/SwitchSearchPresentation.en-US.tsx"></demo>

## Content and presentation

### Cancel Button

<demo src="../example/demos/CancelTicketSearch.en-US.tsx"></demo>

## Interaction and control

### Interaction states

Use this example for keyword input and search submission. Adjust disabled, read-only and compare the component with the same data. The controls remain available to restore editing; error appearance alone does not run validation.

<demo src="../example/demos/SearchInteractionStates.en-US.tsx"></demo>

### States

<demo src="../example/demos/SearchLoadingFeedback.en-US.tsx"></demo>

### Native form and popup ownership

The active keyword input exclusively owns its configured id. References and cached closed editors use distinct internal ids and leave the accessibility/Tab order. Visible labels associate with their input; `ariaLabel` takes precedence over label text. Field selectors describe field choice, while keyword inputs have their own accessible name.

The reference supplies one native FormData name/value. Popup edits immediately update the same model without duplicating name submission. To use native required and other HTML constraints inside the popup, give the form an id and explicitly associate `form`. Closing releases editor constraint ownership so cached inputs cannot block later submission.

Popup input immediately updates the controlled value. `onCancel` ends the history interface; business code cancels its own requests. A nonempty `recentSearches` list is required to open history. Switching to reading releases history state. Business state controls `loading`: editing stays available and repeat searches are blocked. Ordinary `onSearch` / `onChange` listener Promises do not control waiting.

<demo src="../example/demos/SearchNativeForm.en-US.tsx"></demo>
