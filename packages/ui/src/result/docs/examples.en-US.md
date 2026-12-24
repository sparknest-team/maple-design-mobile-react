It is used to show the results to users.

## Basic examples

### Basic Usage

Next status cycles six local result states and updates the title and graphic; Reset status returns to `info`. These buttons neither send requests nor navigate. `Result` displays the supplied `status` without inferring it from title text.

<demo src="../example/demos/ResultBasic.en-US.tsx"></demo>

## Content and presentation

### Status

Result supports `info`, `success`, `warning`, `danger`, `question`, `empty`, `403`, `404`, and `500`. Built-in graphic entry animation follows `animation` and the system reduced-motion preference. The `icon` prop replaces the built-in graphic and can receive the normalized `size`; its content controls its own size and animation.

<demo src="../example/demos/ResultPopup.en-US.tsx"></demo>
