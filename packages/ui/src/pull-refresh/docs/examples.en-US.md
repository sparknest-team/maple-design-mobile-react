Provides pull-to-refresh interaction at the top of a list.

## Basic examples

### Basic Usage

<demo src="../example/demos/PullRefreshList.en-US.tsx"></demo>

`animationDuration` and `successDuration` accept finite nonnegative milliseconds or numeric strings; zero is valid, and invalid values use the respective default. Without `successBgColor`, the indicator uses the theme background; without `successColor`, it uses the success color token rather than the normal inline color.

A selector target must exist when bound; invalid or missing targets throw. Changing `target` rebinds and settles the indicator to the current `value`. No imperative refresh method is part of the public contract.

Provide a keyboard-accessible button that invokes the same refresh operation, with `disabled` and `aria-busy` derived from business state. A separate `role="status"` region can announce completion or failure. `onRefresh` is a notification: accept `onValueChange` / `onChange` with `true` and set `value` to `false` when the operation completes; returned promises do not control state.
