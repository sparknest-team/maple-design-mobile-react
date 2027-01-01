Both libraries use the same implementation and examples; package prefixes, themes and registration stay local.

## Basic examples

### Basic usage

Avatars default to a circle at the default size. Use children for text or icons, or pass an image.

<demo src="../example/demos/AvatarBasics.en-US.tsx"></demo>

## Appearance and states

### Size and shape comparison

Compare space used at each size, then round and square boundaries. Image fitting and fallback remain separate.

<details>
<summary>Configuration details and limits</summary>

#### Size

`size` sets width and height. Numbers are px; strings are CSS lengths such as `3rem`. Text and image avatars both use it.

#### Shape

`shape` supports circle and square.

</details>

<demo src="../example/demos/AvatarShapeSizes.en-US.tsx"></demo>

### Color and border

`color` sets the background. `bordered` / `borderColor` control the outline.

<demo src="../example/demos/AvatarColors.en-US.tsx"></demo>

### Hoverable

`hoverable` scales the avatar on hover, alone or inside a group.

<demo src="../example/demos/AvatarHoverFeedback.en-US.tsx"></demo>

## Layout and arrangement

### Group direction and overflow

Compare horizontal and vertical groups, maximum counts, stacking and overflow indicators.

<details>
<summary>Configuration details and limits</summary>

#### Avatar group

`AvatarGroup` stacks children. Use `bordered` for layered outlines, `maxCount` to fold extras into a Popover, `maxStyle` for the summary avatar, and `zIndexAscend` for stacking order. `shape` / `size` / `offset` apply to every child.

#### Vertical group

`vertical` stacks avatars in a column. `offset` is the overlap, in px when numeric.

</details>

<demo src="../example/demos/AvatarGroupLayout.en-US.tsx"></demo>

## Content and presentation

### Auto-fit text

Long text scales to the avatar width by default. Updated child text is measured after rendering; shortening it restores the original scale when it fits. Set `autoFixFontSize` to `false` to keep the original size.

<demo src="../example/demos/AvatarAutoFit.en-US.tsx"></demo>

### Image avatar

Set `imageUrl` and provide `alt`. You can also place an image component inside children.

<demo src="../example/demos/AvatarImageSources.en-US.tsx"></demo>

### Image fit

`objectFit` controls how the image fills the avatar.

<demo src="../example/demos/ObjectFit.en-US.tsx"></demo>

### Loading and fallback

`lazy` enables lazy loading. `loading` is the placeholder. Failed loads can use an `error` image or `errorContent`; for private object storage presigned avatars, pass `resolveUrl` to resolve missing initial `imageUrl` values on demand (respecting `lazy` viewport entry) and retry once automatically on 403 signature expiration.

<demo src="../example/demos/ProfileImageFallbackDemo.en-US.tsx"></demo>

## Interaction and control

### Trigger icon

`triggerIcon` adds an action. `triggerType` is `button` or `overlay`; clicks invoke `onClick`.

<demo src="../example/demos/AvatarDemo.en-US.tsx"></demo>
