Display temporary system notices or campaign messages.

## Basic examples

### Basic Usage

<demo src="../example/demos/NoticeBarTypes.en-US.tsx"></demo>

### Pause scrolling

Use `paused` with an action button to let readers pause and resume. When the system requests reduced motion, content wraps without animation.

`speed` is measured in CSS pixels per second. The cycle is recalculated when the container, text, or slot content changes size; animation progress is retained, so the visible position may shift. Provide a pause button in `action` as shown below, or use `closable` to let readers dismiss continuous motion.

<demo src="../example/demos/NoticeBarPausable.en-US.tsx"></demo>
