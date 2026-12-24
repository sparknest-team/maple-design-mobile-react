Verification-code input supporting whole-code distribution, formatting and form inheritance.

## Basic examples

### Basic input

<demo src="../example/demos/VerificationCodeDemo.en-US.tsx"></demo>

## Appearance and states

### Variants and masking

<demo src="../example/demos/CodeAppearance.en-US.tsx"></demo>

### Appearance combinations

Use this example for segmented verification-code input. Adjust variant, size and compare the component with the same data. Keep the content unchanged while comparing the available settings.

<demo src="../example/demos/CodeAppearanceLab.en-US.tsx"></demo>

### Read-only, disabled and error

<demo src="../example/demos/CodeStates.en-US.tsx"></demo>

## Data and options

### Pasting, formatting and separators

initial means no public override. CSS reads size fallbacks at the component element. Override through component style or theme.

Inherits the nearest `dir="ltr|rtl"`, including runtime changes and local overrides. Verification codes are LTR content: rendering, pasting and focus movement use the original string order, while outer align start/end follows reading direction. RTL does not reverse code characters. Numeric and text codes share this order contract.

<demo src="../example/demos/CodeFormatting.en-US.tsx"></demo>

## Interaction and control

### Interaction states

Use this example for segmented verification-code input. Adjust disabled, read-only, error feedback and compare the component with the same data. The controls remain available to restore editing; error appearance alone does not run validation.

Set `editMode` on the field, FormItem or Form, in that order of precedence. The default is `direct`. Confirm to save a draft or cancel to keep the original value.

`beforeCommit(payload, done, context)` can guard saving the editor. FormItem validates the candidate first; invalid candidates keep the editor open. `open / defaultOpen / onOpenChange` control the editor. `renderRead` customizes read content. See the unified field presentation examples in Form.

<demo src="../example/demos/CodeStateLab.en-US.tsx"></demo>
