Keep edge-aligned content clear of display cutouts, rounded corners and the home indicator. Browsers normally provide the insets; an App WebView can supply its own values.

| Layout | Approach |
| --- | --- |
| Content away from viewport edges | Usually no extra configuration |
| Bottom actions or fullscreen edge content | Wrap the affected region and choose `edges` |
| Popup or TabBar already handles safe areas | Use its own switch; avoid adding the same outer padding |
| Native host already avoids an edge | Explicitly override that edge with `0` |

## Basic examples

### Bottom padding and nesting

Stripes show safe-area padding. Change the inset, set it to zero, or disable nested protection to compare duplicate spacing, even on desktop.

<demo src="../example/demos/SafeAreaDemo.en-US.tsx"></demo>

## Page and component composition

### App page simulation

Choose portrait, landscape, asymmetric Duo simulations or zero insets. Inspect a scrolling page, fixed actions and field popups. Each edge accepts 0–120 CSS px. Landscape fits the available width; native-size viewing is optional.

The page consumes top/left/right; the footer consumes bottom once. Measurements show real padding, including normal popup content spacing. Additional form, upload and date controls appear under More form options.

<demo src="../example/demos/SafeAreaApplication.en-US.tsx"></demo>

### Component integration

Choose an edge-aligned component, adjust bottom, left and right insets independently and open it. Expand the measurements when you need exact values. Simulation stays local to this example.

<demo src="../example/demos/SafeAreaComponents.en-US.tsx"></demo>

### Asymmetric safe areas on Duo

Duo outer and inner displays in both orientations, plus left and right Split View windows, update the viewport and simulated insets together. Expanded / collapsed toolbar controls select small / large viewport heights. Left / right avoidance swaps asymmetric insets on the current viewport; zero only clears the insets.

WebKit Safari 27.1 CSS viewport sizes (width × small/large height): outer portrait 382 × 580/618, outer landscape 594 × 368/406, inner portrait 669 × 867/902, inner landscape 951 × 585/620, each split window 385 × 571/609. These are not physical display dimensions. Insets are independent stress-test values, not measured insets for those viewports; do not compensate again for a side rail Safari already excludes. Read each edge independently. The host must update the remaining insets relative to the WebView content viewport after folding, unfolding, rotation, Split View or safe-area changes; pass `0` for edges already handled by the host.

Safari and native apps may expose different usable viewports. Keep browser `env()` defaults unless the host supplies accurate remaining insets. Do not copy native side-rail widths into a webpage. A fold inside the screen requires separate segmented layout and cannot be represented by four edge insets.

References: [WebKit web adaptation](https://webkit.org/blog/18486/webkit-features-for-safari-27-1/) and [Apple safe-area guidance](https://developer.apple.com/videos/play/tech-talks/111461/).
