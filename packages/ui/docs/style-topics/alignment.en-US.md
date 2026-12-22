## Core Principle: Three-Tier Spacing Ownership

Maple (mobile) and Cedar (desktop) share a unified container inset scale, three-tier spacing ownership model, and explicit `flush` container contract. Never stack horizontal padding across flow wrappers and surface containers at the same time:

| Tier | Representative Components | Default Horizontal Inset (`md`) | Responsibility |
| --- | --- | --- | --- |
| Surface Container | `Card`, `Section(outline / tonal)`, `List`, `Cell`, `Collapse` | `16px` (`--mp-sys-space-6`) | Owns background, border, or full-row hit targets across the five-step scale: `xs: 8px`, `sm: 12px`, `md: 16px`, `lg: 20px`, `xl: 24px` |
| Pure Flow Wrapper | `Form`, `Section(plain / heading-line)`, `PageHeader` | `0px` | Has no card border or fill; uses `padding-inline: 0` symmetrically so children align directly to the parent content box |
| Field Control | `Input(standard)`, `readPretty`, `editMode="popup / click / dblclick"` | `0px` text keyline | Borderless inputs, read-only text, and deferred-edit triggers start at `0px`; hover capsules expand outward internally |

## Scenario 1: Unified `16px` Keyline Across Standalone Containers

When `Card`, `Section(variant="outline" | "tonal")`, `List`, `Cell`, and `Collapse` stack vertically on a page, their default `md` headings, text origin, inset dividers, and trailing actions all align at `16px` (`--mp-sys-space-6` / `--c-sys-space-6`), eliminating the jagged edges previously caused by mixing `12px`, `13px`, `16px`, and `20px`.

## Scenario 2: Symmetric `0px` Edges on `Section(plain)`

`Section(variant="plain" | "heading-line")` is a pure flow grouping wrapper rather than a card surface. Both its header and body keep `0px` horizontal padding on both sides so trailing header actions (`extra`) align flush with form controls below.

## Scenario 3: Form Cell Mode & Deferred-Edit Text Keylines

- **Mobile `Form` (`layout="horizontal"` + `itemDivider`)**: `Form` adds no outer inline padding of its own, sharing the `16px` keyline with `Cell` inside a `16px` page container or `Card`. Meanwhile, `editMode="popup"` sets `.mp-field-presentation__reference` horizontal padding to `0`, matching `Input(variant="standard")` and `readPretty`.
- **Desktop Cedar `editMode="click" | "dblclick"`**: `.c-field-presentation__reference` applies `margin-inline: -8px; padding: 0 8px` inside `.c-field-presentation__reference-group`, expanding the hover capsule outward while keeping the value text anchored at `0px` and preserving popup anchor coordinates.

## Scenario 4: Explicit `flush` Containers for `Cell` and Borderless `List`

When interactive `Cell` rows or a borderless `List(bordered={false})` sit inside a padded outer container, **setting `padding-inline: 0` on the child row is wrong** (it clips touch ripples and hover backgrounds inside the parent's `16px` padding), and **cross-component negative-margin CSS is avoided** so intermediate wrapper divs never break alignment or couple private DOM structures.

Every padded container exposes a unified **`flush`** prop that clears padding on the container body while preserving `16px` insets on headers and footers. Child `Cell` and `List` rows keep their native `16px` padding for edge-to-edge ripples and a locked `16px` keyline:

| Container | `flush` Behavior & Per-Item Override |
| --- | --- |
| `Card` | Clears body padding and leading/trailing gaps when header/footer is absent; preserves header & footer insets |
| `Section` | Clears body padding while preserving header insets (`plain` / `heading-line` are already `0` and remain `0`) |
| `Collapse` / `Collapse.Item` | Clears expanded panel content padding; `Collapse.Item` inherits `Collapse` `flush` and accepts `flush={true \| false}` |
| `Tabs` / `TabPane` / `TabItem` | Clears default panel content padding; `TabPane` / `TabItem` inherits `Tabs` `flush` and accepts `flush={true \| false}` |
| `Dialog` | Clears body padding in standard (non-`simple`) mode while preserving header and footer insets |

```tsx
{/* 1. Card hosting full-bleed Cell rows */}
<Card title="Account & Security" flush>
  <Cell title="Phone Number" extra="138****8888" border clickable ripple />
  <Cell title="Trusted Devices" clickable ripple />
</Card>

{/* 2. Collapse with group-level flush and per-item flush={false} override */}
<Collapse defaultValue={["devices", "notice"]} flush>
  <Collapse.Item name="devices" title="Bound Terminals (Full-Bleed Rows)">
    <Cell title="iPhone 16 Pro" border clickable ripple />
    <Cell title="Field Inspection Pad" clickable ripple />
  </Collapse.Item>
  <Collapse.Item name="notice" title="Security Policy (Padded Copy)" flush={false}>
    High-value asset transfers are restricted for 24 hours after changing primary devices.
  </Collapse.Item>
</Collapse>

{/* 3. Tabs with per-pane flush */}
<Tabs defaultValue="list">
  <Tabs.TabPane name="list" title="Inspection Queue" flush>
    <Cell title="Hongqiao Winter Survey" border clickable ripple />
    <Cell title="Jiading Depot Audit" border clickable ripple />
  </Tabs.TabPane>
  <Tabs.TabPane name="summary" title="Overview">
    Standard prose tabs preserve their default vertical panel padding.
  </Tabs.TabPane>
</Tabs>
```

## Mandatory Checklist for Future Component Changes

1. Bordered or filled surface containers must follow `xs(8px) / sm(12px) / md(16px) / lg(20px) / xl(24px)` horizontal insets.
2. Containers with default body padding must expose `flush?: boolean` to zero out body padding (compound containers such as `Collapse` and `Tabs` must support group inheritance plus per-item boolean overrides); never write cross-component negative-margin selectors to cancel parent padding.
3. Unbordered flow wrappers must never add asymmetric or implicit inline padding.
4. Deferred-edit hover capsules must expand outward inside their own anchor wrapper with negative `margin-inline` + equal `padding-inline` so the `0px` text keyline never shifts.
