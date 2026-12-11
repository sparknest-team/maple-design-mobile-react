# PullRefresh

Pull down from the top of the nearest scrollable ancestor to request a refresh. Pass an element or an existing selector as `target` to choose the scroll container. Changing the target rebinds the gesture. Animation and success durations accept finite, nonnegative numbers or numeric strings in milliseconds. Zero is valid.

`onValueChange(true)` and then `onChange(true)` request loading before `onRefresh` notifies the application to refresh. In controlled usage, the parent sets `value` and resets it to false on completion. Keeping it false retracts the indicator and allows a new pull. Use `defaultValue` to initialize uncontrolled state.

Offer a keyboard button that uses the same application refresh logic. Announce completion or failure in a status region.
