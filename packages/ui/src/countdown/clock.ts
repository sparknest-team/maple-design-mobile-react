export interface CountdownTimeData { days:number; hours:number; minutes:number; seconds:number; milliseconds:number }
const SECOND = 1000
const MINUTE = 60 * SECOND
const HOUR = 60 * MINUTE
const DAY = 24 * HOUR

export function parseFormat(format: string, time: CountdownTimeData): string {
  const scannedTimes = Object.values(time)
  const scannedFormats = ['DD', 'HH', 'mm', 'ss']
  const padValues = [24, 60, 60, 1000]

  scannedFormats.forEach((scannedFormat, index) => {
    if (!format.includes(scannedFormat)) {
      scannedTimes[index + 1] += scannedTimes[index] * padValues[index]
    } else {
      format = format.replaceAll(scannedFormat, String(scannedTimes[index]).padStart(2, '0'))
    }
  })

  if (format.includes('S')) {
    const ms = String(scannedTimes[scannedTimes.length - 1]).padStart(3, '0')

    format = format.replace(/SSS|SS|S/g, (token) => (token === 'SSS' ? ms : ms.slice(0, token.length)))
  }

  return format
}

export function splitTime(durationTime: number): CountdownTimeData {
  return {
    days: Math.floor(durationTime / DAY),
    hours: Math.floor((durationTime % DAY) / HOUR),
    minutes: Math.floor((durationTime % HOUR) / MINUTE),
    seconds: Math.floor((durationTime % MINUTE) / SECOND),
    milliseconds: Math.floor(durationTime % SECOND),
  }
}

interface Options {
  time: number | string;
  autoStart: boolean;
  onChange?: (value:CountdownTimeData) => void;
  onEnd?: () => void;
}
export function duration(time:number | string) {
  const ms = Number(time);
  return Number.isFinite(ms) ? Math.max(0,ms) : 0;
}
export function createClock(update:(value:CountdownTimeData) => void) {
  let options: Options = {time:0,autoStart:true};
  let active = false, running = false, ended = false, resume = false, prepare = true;
  let remaining = 0, deadline = 0, generation = 0;
  let handle: number | undefined;
  let startAfterReset: boolean | undefined;

  function publish(notify:boolean) {
    const data = splitTime(remaining);
    update(data);
    if (notify) options.onChange?.(data);
  }
  function tick(expected:number) {
    if (!active || !running || expected !== generation) return;
    handle = undefined;
    const token = ++generation;
    const now = performance.now();
    if (token !== generation) return;
    remaining = Math.max(0,deadline - now);
    publish(true);
    if (token !== generation) return;
    if (remaining === 0) {
      running = false;
      ended = true;
      options.onEnd?.();
    } else {
      handle = requestAnimationFrame(() => tick(token));
    }
  }
  function start() {
    if (!active || running || ended) return;
    running = true;
    deadline = performance.now() + remaining;
    tick(generation);
  }
  function pause() {
    if (!active && prepare) startAfterReset = false;
    resume = false;
    generation++;
    if (handle !== undefined) cancelAnimationFrame(handle);
    handle = undefined;
    if (running) {
      remaining = Math.max(0,deadline - performance.now());
      running = false;
      if (active) publish(false);
    }
  }
  function reset() {
    if (!active) {
      prepare = true;
      startAfterReset = options.autoStart;
      return;
    }
    const autoStart = startAfterReset ?? options.autoStart;
    startAfterReset = undefined;
    pause();
    remaining = duration(options.time);
    ended = false;
    const token = generation;
    publish(true);
    if (token === generation && autoStart) start();
  }
  return {
    controls:{start,pause,reset},
    configure(next:Options) {
      const changed = !Object.is(options.time,next.time);
      options = next;
      if (changed && active) reset();
      else if (changed) {
        prepare = true;
        startAfterReset = undefined;
      }
    },
    activate() {
      active = true;
      if (prepare) {prepare = false;reset();}
      else if (resume) {resume = false;start();}
    },
    suspend() {
      const wasRunning = running;
      pause();
      active = false;
      resume = wasRunning;
    },
  };
}
