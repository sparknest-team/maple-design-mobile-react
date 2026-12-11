export function revealOption(scroller: HTMLElement, row: HTMLElement) {
  if (!scroller.clientHeight) return;
  const bounds = scroller.getBoundingClientRect();
  const option = row.getBoundingClientRect();
  const scale = scroller.offsetHeight ? bounds.height / scroller.offsetHeight || 1 : 1;
  const top = bounds.top + scroller.clientTop * scale;
  const bottom = top + scroller.clientHeight * scale;
  if (option.top < top) scroller.scrollTo(scroller.scrollLeft, scroller.scrollTop + (option.top - top) / scale);
  else if (option.bottom > bottom) scroller.scrollTo(scroller.scrollLeft, scroller.scrollTop + (option.bottom - bottom) / scale);
}
