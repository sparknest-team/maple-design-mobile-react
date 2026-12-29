## Choose the right prop for your task

| Task | Prop | Scenario below |
| --- | --- | --- |
| Emit `null`, `-1`, or another target value when clicking Clear | `emptyValue` | Clear icon vs. manual deletion |
| Treat API sentinel `-1` as unselected in UI and missing for `required` | `emptyValues` | API empty markers and required validation |
| Preserve empty string `""` as a valid "All" option | Exclude `""` from `emptyValues` | Valid empty-string option |
| Display `"-"` or `"No data"` when `readPretty` content is empty | `emptyText` | Reading placeholders and inheritance |

Each prop has a single responsibility and never derives the others: `emptyValue` defines the output of an explicit clear action, `emptyValues` defines which values count as empty, and `emptyText` defines reading-mode placeholder copy. Rendering or changing configuration never mutates parent state or alters controlled ownership.

## Interactive scenarios

### Clear icon vs. manual deletion

Click the clear icon inside the input to emit `null`; restore the initial value and delete all characters with Backspace to emit `""`. The model readout below quotes strings so you can distinguish `""` from `null`.

<demo src="../src/input/example/empty-value.en-US.tsx"></demo>

Deleting characters via the keyboard is a regular text input event and does not invoke `emptyValue`. `Form` reset restores recorded initial values rather than running a user clear action. See [Input](/en-US/components/input/).

### Valid empty-string option

When the "All" option uses `value=""`, selecting it should remain visibly selected. Configure `emptyValues={[null, undefined]}` to exclude `""`, while setting `emptyValue={null}` independently for the clear action.

<demo src="../src/select/example/demos/SelectEmptyValues.en-US.tsx"></demo>

`Select` preserves valid empty-string options by default. Explicit `emptyValues` aligns field display with `Form` `required` validation, and clearing the filter query string never deletes the committed selection. See [Select](/en-US/components/select/).

### Empty markers and valid zero

Add `-1` to `emptyValues` when your backend uses `-1` for missing numeric values, and pair it with `emptyValue={-1}` if clearing should emit `-1` back. The initial field renders blank while holding `-1`; setting `0` displays a valid zero, and clearing returns to `-1`.

<demo src="../src/input-number/example/demos/EmptyMarkers.en-US.tsx"></demo>

`0` and `false` are valid values by default—never classify emptiness with `!value`. Manual keyboard deletion in `InputNumber` follows numeric parsing rules and may emit `undefined` rather than `emptyValue`. See [InputNumber](/en-US/components/input-number/).

### API empty markers and required validation

Here `Form` provides `emptyValues={[null, undefined, -1]}` to its descendant fields while `Select` configures `emptyValue={-1}`. Validate the initial sentinel, pick a department and validate again, then clear and re-validate to see `required` catch `-1`.

<demo src="../src/form/example/demos/FormEmptyValuesValidation.en-US.tsx"></demo>

Setting `emptyValue={-1}` alone does not mark `-1` as empty, and including `-1` in `emptyValues` alone does not change clear output. `required` executes on explicit validation calls or configured triggers rather than firing passively on mount. See [Form](/en-US/components/form/).

### Reading placeholders and inheritance

In `readPretty` mode, empty fields resolve their placeholder along the inheritance chain while valid `0` renders as `0`. Switching `Form`'s `emptyText` updates only inheriting empty fields, and toggling between reading and editing leaves the underlying state untouched.

<demo src="../src/form/example/demos/FormReadingPlaceholders.en-US.tsx"></demo>

Precedence follows **Field `emptyText` > `FormItem` `emptyText` > `Form` `emptyText` > `"-"`**. Passing `emptyText=""` renders blank, and custom `renderRead` renderers always win. `emptyText` is distinct from editing `placeholder` and is never submitted or validated.

## Rules and boundaries

### `emptyValues`: recognizing empty models

- **Replace-on-override inheritance**: Field `emptyValues` overrides `FormItem`, which overrides `Form`; arrays replace rather than merge. Unconfigured text inputs treat `null`, `undefined`, and `""` as empty, while `Select` and numeric fields keep their nullish defaults.
- **Scalars vs. collections**: Scalars compare via `includes` (`0` and `false` remain valid); objects compare by reference. An empty array `[]` always represents an empty multi-select collection, whereas `[null]` does not.

### `emptyValue`: defining clear-action output

- **Factory syntax for `undefined`**: Omitting `emptyValue` or passing `emptyValue={undefined}` preserves the component's built-in default clear value. On numeric or temporal controls that support `undefined` output, pass a factory `emptyValue={() => undefined}` to request `undefined` explicitly.
- **Action-time evaluation**: Factories execute only during actual user clear actions—never during mount, reading rendering, or validation. `emptyValue` is not automatically added to `emptyValues` (clearing to `0` can restore a valid number).

### Required rules, Zod, and controlled ownership

- **Built-in `required` vs. custom schemas**: When `emptyValues` is configured, built-in `required` follows the primary field's empty policy, whereas custom validators and [Zod Validation](/en-US/guide/zod-validation/) schemas always receive the raw model value.
- **Orthogonal to controlled ownership**: Controlled state ownership (`value !== undefined`) is separate from business emptiness. Adding `-1` to `emptyValues` keeps `value={-1}` controlled, and removing `undefined` from `emptyValues` does not make `value={undefined}` controlled. See [Controlled and uncontrolled](/en-US/guide/controlled-uncontrolled/).
