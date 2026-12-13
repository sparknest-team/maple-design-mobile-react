## Basic examples

### Plain section

<demo src="../example/demos/SectionPlain.en-US.tsx"></demo>

### Section with a line

`heading-line` is the default variant.

<demo src="../example/demos/SectionLine.en-US.tsx"></demo>

### Outlined section with a custom heading

Use `title` and `description` for the section header. `showMarker` adds an accent before the heading, and `headingLevel` sets its HTML level.

<demo src="../example/demos/SectionOutline.en-US.tsx"></demo>

### Section size, heading and content

Toggle the heading, description and body independently. Try each style and status. Without a heading, an enabled marker spans the section. Size controls spacing, and `headingLevel` chooses `h1` through `h6` (defaulting to `h4`).

<demo src="../example/demos/SectionSizes.en-US.tsx"></demo>

### Grouping inline form fields

Inside `Form`, `Section` defaults to `heading-line`. Pass `showMarker` to display a heading marker. The fields follow the inline layout and wrap when space is limited.

<demo src="../example/demos/SectionInlineForm.en-US.tsx"></demo>

## Appearance and states

### Appearance configuration comparison

<demo src="../example/demos/Appearance.en-US.tsx"></demo>

## Additional examples

### Switch between outline and tonal variants

<demo src="../example/demos/SectionDemo.en-US.tsx"></demo>
