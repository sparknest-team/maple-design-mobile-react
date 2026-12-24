## Basic examples

### Basic usage

<demo src="../example/demos/LoadingBasic.en-US.tsx"></demo>

### Intro

Loading component for performing animations when data is loaded.

## Appearance and states

### Loading shape, size and color

Compare the shape, size, and color of loading indicators. Container masks and overlays remain separate.

The loading overlay mask prevents default click behavior and propagation. Clicking it does not activate Card or ordinary parent click handlers. Normal clicking resumes after loading. It does not disable keyboard access to underlying controls; set those controls' `disabled` props to block all interaction.

<demo src="../example/demos/LoadingAppearance.en-US.tsx"></demo>

## Layout and arrangement

### Wrap

Content-overlay class: `.mp-loading__content-overlay`. Changing `fullscreen` while loading moves the overlay between the host and its owner document body while host children stay in place; multiple `fullscreen` instances share a counted scroll lock.

<demo src="../example/demos/LoadingDemo.en-US.tsx"></demo>

## Content and presentation

### Loading Directive

The two `LoadingOverlay` examples (the React equivalent of Vue's `v-mp-loading` directive) keep independent loading states. Their controls and host cards are stacked using Space's `direction="column"`; turning one off leaves the other overlay unchanged.

`LoadingOverlay` attaches to an existing `host` element and accepts `loading`, `tip`, `type`, `size`, `radius`, `color`, `hideIcon`, `fullscreen`, and `background` matching `Loading` props. Wrapper mode applies `opacity: 0.38` to its children, whereas `LoadingOverlay` preserves the host DOM and renders the built-in Loading indicator with an equivalent translucent background overlay.

<demo src="../example/demos/OverlayDemo.en-US.tsx"></demo>
