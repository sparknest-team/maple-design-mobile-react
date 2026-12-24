The current page uses primary text color with normal font weight and `aria-current="page"`. Plain text has no interaction feedback. Links, click actions and dropdown triggers use brand color, pointer cursor, hover / pressed feedback and a visible keyboard focus outline. Click actions support Enter and Space. Keep the last item as plain text unless an action is explicitly supplied.

On touch devices, interactive items have a minimum 44 × 44px target. Press feedback clears after release; mouse hover styles do not stick. The default ellipsis is static; use a focusable button in `moreIcon` with a Tooltip to reveal omitted paths.

The default navigation landmark and ellipsis labels follow the current locale. Set `aria-label` on the root to customize the landmark name.

### Intro

Identify the page location in a hierarchy and navigate upward when needed. The API aligns with Cedar Design Web core features (`routes` / `maxCount` / `separator`). Affix positioning is not included for mobile.

## Basic examples

### Basic Usage

<demo src="../example/demos/BreadcrumbBasic.en-US.tsx"></demo>

## Content and presentation

### Route Configuration

Pass breadcrumb data via `routes`. Ancestor paths render as native links; the current page remains text. Customize with `itemRender`.

<demo src="../example/demos/BreadcrumbRoutes.en-US.tsx"></demo>

### Dropdown

<demo src="../example/demos/BreadcrumbDemo.en-US.tsx"></demo>

### Max Count

Limit visible items with `maxCount`. Overflow is collapsed into an ellipsis. Customize with `moreIcon`.

<demo src="../example/demos/BreadcrumbMaxCount.en-US.tsx"></demo>

### Link & Click

Compare plain text, `href` links and `onClick` actions. Activate an item to see the result below. Collapsed items do not trigger `onClick`.

<demo src="../example/demos/BreadcrumbLinks.en-US.tsx"></demo>

## Customization and slots

### Custom Separator

Compare a custom node separator, parent `separator` prop and child override. Child settings take precedence.

<demo src="../example/demos/BreadcrumbSeparator.en-US.tsx"></demo>

### Custom Icon

<demo src="../example/demos/BreadcrumbIcon.en-US.tsx"></demo>

For routes with `children`, the parent remains a link and a separate button opens the menu. Selecting a child calls `onSelect(route, event)` on the root; the application decides whether to navigate. Listen on individual manually composed `Breadcrumb.Item` components for their `onSelect` callbacks.
