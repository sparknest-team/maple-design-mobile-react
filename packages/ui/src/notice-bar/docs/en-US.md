# NoticeBar

Pass `text` or children to render a notice. The `icon` accepts a registered icon name or a React node. The built-in close button uses the nearest LocaleProvider for its accessible name. Supply `action` for a custom control. Closing emits `onClose` and hides the mounted notice. Remount it to show it again.

Enable `scrollable` to animate the message. The `paused` prop preserves the current position while paused, and `onReplay` runs after each completed cycle. Changes to the container or message size recalculate the duration. String values for `speed` and `delay` use their numeric prefixes. Speed is at least 1 px/s. Invalid delays fall back to zero and negative delays start partway into the animation. With reduced motion enabled, the message wraps and remains static.

The notice inherits reading direction. RTL changes both the element order and the direction of motion.
