## Basic examples

### Basic Usage

Supports touch, primary mouse clicks and host Enter / Space. Mouse ripples expand from the press location and end on release or window blur. Nonprimary buttons and compatibility mouse events after touch are ignored. Keyboard ripples expand from the center; use native buttons for interactive hosts.

<demo src="../example/demos/RippleBasic.en-US.tsx"></demo>

## Appearance and states

### Custom Color

<demo src="../example/demos/RippleCustomColor.en-US.tsx"></demo>

### Disabled Status

<demo src="../example/demos/RippleDisabled.en-US.tsx"></demo>

## Content and presentation

### Longer motion tokens

Repeated release does not duplicate work. Disabling or unmounting cleans owned timers and direct child ripples without removing nested instances. Enter and Space activate on this host and end only on matching keyup or blur. Plain divs must provide their own interactive semantics, keyboard behavior and accessible names; MpRipple and useRippleRef supply none.

<demo src="../example/demos/RippleMotionToken.en-US.tsx"></demo>

## Additional examples

### Ripple and native activation

Toggle the ripple and keep activating the buttons, or compare the two ripple speeds.

<demo src="../example/demos/RippleDemo.en-US.tsx"></demo>
