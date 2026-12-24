# Carousel

Focus the carousel and use the arrow keys to change stops. Home and End select the first and last stops.

[Keyboard Control](../example/demos/KeyboardImages.en-US.tsx)

[Multiple Slides Per View](../example/demos/MultipleSlides.en-US.tsx)

Object-form `autoPlay` pauses while the carousel has focus or the pointer hovers over it. Set `hoverToPause: false` to keep playing on hover. After React Activity hides and restores the carousel, automatic playback starts a new interval.

You can keep `next`, `prev`, `to`, and `resize` from a `CarouselInstance` ref. Navigation follows the current slide list, loop setting, and callbacks. In controlled mode, `to(page, { event: false })` still calls `onValueChange`. After switching orientation, `resize()` measures along the new axis.

## Controlled navigation, custom indicators and auto sizing

Use the preview to accept or decline navigation requests, jump to a chapter, or switch axes and resize the cards. [Open the copyable examples](#components/carousel)
