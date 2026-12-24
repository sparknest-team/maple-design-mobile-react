Display some space occupying elements with transition effect to optimize the loading process.

## Basic examples

### Basic Usage

<demo src="../example/demos/SkeletonBasic.en-US.tsx"></demo>

## Content and presentation

### Skeleton content shapes

Compare text-row placeholders with avatar and card shapes according to the final content layout.

<demo src="../example/demos/SkeletonShapes.en-US.tsx"></demo>

### Animation

Built-in motion respects `prefers-reduced-motion: reduce`, keeping content and state feedback while disabling decorative animations. Adapt custom animations to that preference in your application.

Built-in Skeleton placeholders and standalone Line/Shape primitives default to `aria-hidden="true"`. The root exposes waiting through `aria-busy`. Custom `template` content and the loaded default content remain accessible and can supply business status messages.

<demo src="../example/demos/SkeletonAnimation.en-US.tsx"></demo>

### Fullscreen Mode

The demo restores content after two seconds using its own timer. Skeleton neither fetches data nor finishes loading automatically; control `loading` from the result of your application request.

<demo src="../example/demos/SkeletonFullscreen.en-US.tsx"></demo>

## Customization and slots

### Custom Template

<demo src="../example/demos/SkeletonDemo.en-US.tsx"></demo>
