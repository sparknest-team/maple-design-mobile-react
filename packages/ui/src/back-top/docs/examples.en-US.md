A native button that scrolls the page or an explicit container to the top, with full keyboard support.

## Basic examples

### Basic usage

<demo src="../example/demos/BackTopDemo.en-US.tsx"></demo>

## Customization and slots

### Custom position

<demo src="../example/demos/BackTopPosition.en-US.tsx"></demo>

## Interaction and control

### Switch scroll container

<demo src="../example/demos/BackTopSwitch.en-US.tsx"></demo>

### Content and events

<demo src="../example/demos/BackTopContent.en-US.tsx"></demo>

The examples use isolated local containers. Omit `targetContainer` to listen to the page, not the nearest scrollable ancestor. A selector that is invalid or missing hides the button; use a getter function for a container mounted asynchronously. `popupContainer` controls where the button renders, not what scrolls.

## Lifecycle and edge cases

### Scheduling Lifecycle

`duration` must be finite, nonnegative milliseconds; zero scrolls immediately. The `easing` presets are `linear`, `quartOut`, and `easeInOutCubic`, or pass a custom function receiving normalized 0–1 progress. Switching targets or deactivating the component with React `Activity` cancels in-flight animation, and retained commands stay inert while inactive.

<demo src="../example/demos/BackTopLifecycle.en-US.tsx"></demo>
