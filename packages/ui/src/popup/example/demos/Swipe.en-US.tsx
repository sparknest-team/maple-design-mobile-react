import { useState } from "react";

export default function Swipe() {
  const [open, setOpen] = useState(false);
  const [swipes, setSwipes] = useState(0);
  return (
    <section>
      <button type="button" onClick={() => setOpen(true)}>Open swipe-to-close example</button>
      <output aria-live="polite">Swipe closures {swipes}</output>
      <MpPopup open={open} onOpenChange={setOpen} placement="bottom" swipeToClose swipeThreshold={60}
        safeAreaInsetBottom aria-label="Pull down this title" onSwipeClose={() => setSwipes(value => value + 1)}>
        {({ close }) => <section style={{ padding: 24 }}>
          <h2 data-popup-swipe-handle="">Pull down this title</h2>
          <p>Pull the title down by at least 60 pixels.</p>
          <label>Delivery note <input /></label>
          <button type="button" onClick={() => void close()}>Close popup</button>
        </section>}
      </MpPopup>
    </section>
  );
}
