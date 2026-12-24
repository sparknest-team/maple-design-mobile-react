The cell is a single display item in the list. `title` renders the main text; `children` overrides it when provided.

## Basic examples

### Basic Usage

<demo src="../example/demos/BasicCell.en-US.tsx"></demo>

## Content and presentation

### Icons, descriptions and dividers

Compare leading icons, supplementary descriptions and row separators according to information hierarchy.

<details>
<summary>Configuration details and limits</summary>

#### Show Icon

The examples render `<MIconFire />` in `iconContent`. The Resolver imports it on demand without manual imports or registration. The string API `icon="fire"` only resolves icons already registered in the app; string values do not trigger the Resolver.

#### Show Description

The leading icon, title/description text block, and trailing content are vertically centered. Cell manages spacing and alignment for the icon area; place the icon directly without internal CSS classes.

</details>

Inherits the nearest `dir="ltr|rtl"`, including runtime changes and local overrides. Icons, labels, values and extra content follow reading order, with logical start/end spacing. Explicit device safe-area and physical-position contracts do not reverse.

<demo src="../example/demos/CellContentComparison.en-US.tsx"></demo>

### Use As List Item

<demo src="../example/demos/CellList.en-US.tsx"></demo>

### Address action and a separate pin

Use Enter or Space on the address action to open details. Check the keyboard option to allow only Space. The trailing pin button changes the pinned state independently.

<demo src="../example/demos/AddressCellDemo.en-US.tsx"></demo>
