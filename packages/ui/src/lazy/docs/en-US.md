# Lazy

Lazy loads an image or a CSS background when its host has a layout box in the viewport.

Set `lazy-loading`, `lazy-error` and `lazy-attempt` on the target element to customize the loading image, error image and total attempts, including the first request.

Use `Lazy.configure` in application startup to set module-wide defaults. Pending images retain their source options and subscribe to the updated events. Scrolling, resizing and the other configured events trigger viewport checks.
