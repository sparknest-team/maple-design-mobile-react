import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
} from "react";
export function useRipple(disabled: boolean) {
  const [waves, setWaves] = useState<
    Array<{ id: number; style: CSSProperties }>
  >([]);
  const sequence = useRef(0);
  const timers = useRef(new Set<ReturnType<typeof setTimeout>>());
  useEffect(
    () => () => {
      timers.current.forEach(clearTimeout);
      timers.current.clear();
    },
    [],
  );
  useEffect(() => {
    if (disabled) setWaves([]);
  }, [disabled]);
  const onPointerDown = (event: PointerEvent<HTMLElement>) => {
    if (disabled || event.button !== 0) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const diameter = Math.hypot(rect.width, rect.height) * 2;
    const id = ++sequence.current;
    setWaves((previous) => [
      ...previous,
      {
        id,
        style: {
          width: diameter,
          height: diameter,
          left: event.clientX - rect.left - diameter / 2,
          top: event.clientY - rect.top - diameter / 2,
        },
      },
    ]);
    const timer = setTimeout(() => {
      timers.current.delete(timer);
      setWaves((previous) => previous.filter((wave) => wave.id !== id));
    }, 600);
    timers.current.add(timer);
  };
  return { waves, onPointerDown };
}
