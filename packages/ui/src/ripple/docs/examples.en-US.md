When the element is clicked, a water wave spreading effect is generated.

## Basic examples

### Basic Usage

Supports touch, primary mouse clicks and host Enter / Space. Mouse ripples expand from the press location and end on release or window blur. Nonprimary buttons and compatibility mouse events after touch are ignored. Keyboard ripples expand from the center; ensure interactive hosts carry full keyboard and accessibility semantics.

<demo src="../example/demos/RippleBasic.en-US.tsx"></demo>

## Appearance and states

### Custom Color

<demo src="../example/demos/RippleCustomColor.en-US.tsx"></demo>

### Disabled Status

<demo src="../example/demos/RippleDisabled.en-US.tsx"></demo>

## Content and presentation

### Longer motion tokens

Repeated release does not duplicate work. Disabling or unmounting cleans owned timers and direct child ripples without removing nested instances. Enter and Space activate on this host and end only on matching keyup or blur. Plain divs must provide their own interactive semantics, keyboard behavior and accessible names; `MpRipple` and `useRippleRef` supply none.

<demo src="../example/demos/RippleMotionToken.en-US.tsx"></demo>

### Styles

Automatic resolver integration imports `@maple-design/ui-react/ripple/style`. When importing `Ripple` or `useRippleRef` directly without the resolver, explicitly import that stylesheet in the application entry. Runtime code does not import CSS, so the package can be imported on the server. Unmounting or disabling cancels pending animations; keyboard state belongs to each instance.
