The back button only invokes `onBack`; it does not navigate or call browser history. The demos show a Message notification. Handle the destination in your application. The native button supports click, Enter and Space.

Displays the current page title, context and related actions. Use application-level `className` / `style` for fixed positioning, safe areas and visual backgrounds.

## Basic examples

### Basic usage

Compose the heading and actions with Card and Space. Tap Back, Follow or Create task to show a message. Use `showBack` to display a back arrow to the left of the title and place the primary action at the bottom.

<demo src="../example/demos/PageHeaderDemo.en-US.tsx"></demo>

## Content and presentation

### Breadcrumbs and transparent surfaces

Compare breadcrumb navigation and title hierarchy on transparent surfaces.

<details>
<summary>Configuration details and limits</summary>

#### Content above the heading

Use Card for the surface, the `header` prop for breadcrumbs, and Space to stack the title and subtitle.

#### Transparent background

Use the back button with a mouse or keyboard.

The page header is transparent by default. A tonal Card supplies the outer surface without custom background styles.

</details>

<demo src="../example/demos/PageHeaderSurface.en-US.tsx"></demo>

### Complete structure

Compose the header with Card, Space, Cell, Grid, Statistic and Divider without custom styles. The project details, statistics and actions match the desktop example. The back arrow sits beside the title, while breadcrumbs occupy the separate `header` prop. Mobile stacks the title and project details and places Create task at the bottom.

Inherits the nearest `dir="ltr|rtl"`, including runtime changes and local overrides. The back button sits at inline start; its default icon points right in RTL. Title, subtitle and extra content follow reading order. Custom back content is not mirrored automatically.

<demo src="../example/demos/PageHeaderComplete.en-US.tsx"></demo>
