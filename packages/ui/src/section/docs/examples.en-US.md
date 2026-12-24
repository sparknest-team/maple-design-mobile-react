Group a heading, description, actions and content in a page, drawer or card. Outside forms, the parent layout controls section spacing. Inside Form, Section spans all grid columns, adjusts field spacing, and wraps fields horizontally in inline layout.

## Basic examples

### Plain section

<demo src="../example/demos/SectionPlain.en-US.tsx"></demo>

### Section with a line

`heading-line` is the default variant.

<demo src="../example/demos/SectionLine.en-US.tsx"></demo>

### Outlined section with a custom heading

Use `title` and `description` for the section header. `showMarker` adds an accent before the heading, and `headingLevel` sets its HTML level.

<demo src="../example/demos/SectionOutline.en-US.tsx"></demo>

### Grouping inline form fields

Inside Form, Section defaults to `heading-line`. Pass `showMarker` to display a heading marker. The fields follow the inline layout and wrap when space is limited. Use Divider between sections when needed.

<demo src="../example/demos/SectionInlineForm.en-US.tsx"></demo>

## Appearance and states

### Appearance configuration comparison

Choose a dimension to compare all its values side by side while keeping other settings and content identical.

<demo src="../example/demos/Appearance.en-US.tsx"></demo>

### Section size, heading and content

Toggle the heading, description and body independently. Try each style and status. Without a heading, an enabled marker spans the section. Size controls spacing. Choose a heading level from `h1` to `h6`. Section defaults to `h4`. The preview shows the active combination, font sizes and gaps above the title and description. Turn off “Show description” to hide the description and its spacing. Turn off “Show content” so the body container and its spacing disappear. The heading-to-marker gap is 12px at every size. Override `--mp-section-marker-gap` on the section to customize it. The centered marker is one font size tall for a single line and grows by one line height for each additional line. The description appears below the title.

<demo src="../example/demos/SectionSizes.en-US.tsx"></demo>
