Maple provides fixed semantic utilities `mp-*` (`@maple-design/ui-react/utilities/style`) alongside UnoCSS and Tailwind CSS presets with the `mp-` prefix. Both engines share identical class names (such as `mp-flex`, `mp-p-16`, `mp-text-md`, and `mp-bg-primary`), so enable one generator per app.

Numeric spacing and sizing map directly to pixels (`1 = 1px`), such as `mp-p-8` (8px) and `mp-h-10` (10px); breakpoints are `sm` 768 / `md` 992 / `lg` 1200 / `xl` 1920.

## Basic examples

### Basic usage

<demo src="../example/basic.en-US.tsx"></demo>
