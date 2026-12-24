An easier container using elevation and water effects.

## Basic examples

### Basic Usage

<demo src="../example/demos/PaperBasic.en-US.tsx"></demo>

## Content and presentation

### Borders and corner radii

Compare borders, fully rounded corners and explicit radii independently of live updates and ripple interaction.

<demo src="../example/demos/PaperBorders.en-US.tsx"></demo>

## Customization and slots

### Use Slot

Paper is a low-level surface, not a structured Card. It has no variant/status and no default padding. Borders and elevation are independent. Use it for custom panels, form sections or the surface inside a popup; positioning, focus and button semantics remain outside Paper.

<demo src="../example/demos/PaperSlot.en-US.tsx"></demo>

## Interaction and control

### Live properties

Border and shadow are independent. An explicit radius overrides round. The inner button provides keyboard semantics; its click bubbles to Paper and updates parent-owned feedback.

Use radius and elevation to adjust the surface. Its default background follows the theme.

<demo src="../example/demos/PaperLive.en-US.tsx"></demo>

### Ripple Effect

<demo src="../example/demos/PaperDemo.en-US.tsx"></demo>
