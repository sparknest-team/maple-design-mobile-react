export function transitionTime(element: HTMLElement, property: string) {
  const style = element.ownerDocument.defaultView?.getComputedStyle(element);
  if (!style) {
    return 0;
  }
  const properties = style.transitionProperty
    .split(",")
    .map((value) => value.trim());
  const durations = style.transitionDuration.split(",");
  const delays = style.transitionDelay.split(",");
  const time = (value: string) => {
    const match = value.trim().match(/^(-?\d*\.?\d+)(ms|s)$/);
    return match ? Number(match[1]) * (match[2] === "s" ? 1000 : 1) : 0;
  };
  let result = 0;
  properties.forEach((name, index) => {
    if (name === property || name === "all") {
      result = Math.max(
        0,
        time(durations[index % durations.length]) +
          time(delays[index % delays.length]),
      );
    }
  });
  return result;
}
