import { layoutParent } from "../trigger/geometry";

export interface LazyOptions {
  loading?: string;
  error?: string;
  /** Total attempts, including the initial request. */
  attempt?: number;
  throttleWait?: number;
  filter?: (lazy: LazyContext) => void;
  events?: string[];
}
export type LazyState = "pending" | "success" | "error";
export type LazyContext = LazyOptions & {
  src: string;
  arg: string | undefined;
  currentAttempt: number;
  attemptLock: boolean;
  state: LazyState;
  preloadImage?: HTMLImageElement;
};
export type LazyHTMLElement = HTMLElement & { _lazy: LazyContext };
type ListenTarget = Window | Element;
type Job = {
  context: LazyContext;
  targets: ListenTarget[];
  queued: boolean;
  frame?: { view: Window; id: number };
  cancelImage?: () => void;
};
const BACKGROUND_IMAGE_ARG_NAME = "background-image";
const LAZY_LOADING = "lazy-loading";
const LAZY_ERROR = "lazy-error";
const LAZY_ATTEMPT = "lazy-attempt";
const EVENTS = [
  "scroll",
  "wheel",
  "mousewheel",
  "resize",
  "animationend",
  "transitionend",
  "touchmove",
];
export const PIXEL =
  "data:image/gif;base64,R0lGODlhAQABAIAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==";
const lazyElements = new Set<LazyHTMLElement>();
const jobs = new WeakMap<LazyHTMLElement, Job>();
const signatures = new WeakMap<LazyHTMLElement, string>();
const listenTargets = new Map<ListenTarget, { count: number; events: string[] }>();
const cache: string[] = [];
export const imageCache = {
  cache,
  has: (src: string) => cache.includes(src),
  add(src: string) {
    if (cache.includes(src)) return;
    if (cache.length === 100) cache.shift();
    cache.push(src);
  },
  remove(src: string) {
    const index = cache.indexOf(src);
    if (index !== -1) cache.splice(index, 1);
  },
  clear() {
    cache.length = 0;
  },
};
function inViewport(el: HTMLElement) {
  const view = el.ownerDocument.defaultView;
  if (!view || !el.isConnected || !el.getClientRects().length) return false;
  const box = el.getBoundingClientRect();
  return (
    box.right >= 0 &&
    box.bottom >= 0 &&
    box.left <= view.innerWidth &&
    box.top <= view.innerHeight
  );
}
function getAllParentScroller(el: HTMLElement): ListenTarget[] {
  const view = el.ownerDocument.defaultView;
  if (!view) return [];
  const targets: ListenTarget[] = [view];
  for (
    let parent = layoutParent(el);
    parent && parent !== el.ownerDocument.body;
    parent = layoutParent(parent)
  ) {
    const style = view.getComputedStyle(parent);
    if (
      /auto|scroll/.test(
        style.overflow + " " + style.overflowY + " " + style.overflowX,
      )
    )
      targets.push(parent);
  }
  return targets;
}
export const defaultLazyOptions: LazyOptions = {
  loading: PIXEL,
  error: PIXEL,
  attempt: 3,
  throttleWait: 300,
  events: EVENTS,
};
let timer: ReturnType<typeof setTimeout> | undefined;
let lastCheck = 0;
let checkGeneration = 0;
function cancelScheduledCheck() {
  checkGeneration++;
  if (timer !== undefined) {
    clearTimeout(timer);
  }
  timer = undefined;
}
function scheduleCheck() {
  if (!lazyElements.size) {
    return;
  }
  cancelScheduledCheck();
  const configured = Number(defaultLazyOptions.throttleWait);
  const wait = Number.isFinite(configured) ? Math.max(0, configured) : 300;
  const remaining = wait - (performance.now() - lastCheck);
  if (remaining <= 0) {
    lastCheck = performance.now();
    checkAll();
  } else {
    const generation = checkGeneration;
    timer = setTimeout(() => {
      if (generation !== checkGeneration) {
        return;
      }
      checkGeneration++;
      timer = undefined;
      lastCheck = performance.now();
      checkAll();
    }, remaining);
  }
}
function setSRC(el: LazyHTMLElement, src: string) {
  if (el._lazy.arg === BACKGROUND_IMAGE_ARG_NAME) {
    const escaped = src.replace(/["\\\n\r\f]/g, (char) =>
      char === '"' || char === "\\"
        ? "\\" + char
        : "\\" + char.charCodeAt(0).toString(16) + " ",
    );
    el.style.backgroundImage = `url("${escaped}")`;
  } else {
    el.setAttribute("src", src);
  }
}
function owns(el: LazyHTMLElement, job: Job) {
  return jobs.get(el) === job;
}
function bindEvents(target: ListenTarget, events: string[]) {
  events.forEach((event) =>
    target.addEventListener(event, scheduleCheck, { passive: true }),
  );
}
function unbindEvents(target: ListenTarget, events: string[]) {
  events.forEach(event => target.removeEventListener(event, scheduleCheck));
}
function retainTarget(target: ListenTarget) {
  const registration = listenTargets.get(target);
  if (registration) {
    registration.count++;
  } else {
    const events = [...new Set(defaultLazyOptions.events ?? [])];
    bindEvents(target, events);
    listenTargets.set(target, { count: 1, events });
  }
}
function releaseTarget(target: ListenTarget) {
  const registration = listenTargets.get(target);
  if (!registration || --registration.count > 0) return;
  unbindEvents(target, registration.events);
  listenTargets.delete(target);
}
function clear(el: LazyHTMLElement) {
  const job = jobs.get(el);
  jobs.delete(el);
  if (job) {
    if (job.frame !== undefined) {
      job.frame.view.cancelAnimationFrame(job.frame.id);
    }
    job.cancelImage?.();
    job.targets.forEach(releaseTarget);
  }
  lazyElements.delete(el);
  if (!lazyElements.size) cancelScheduledCheck();
}
function finish(
  el: LazyHTMLElement,
  job: Job,
  state: "success" | "error",
  src: string,
) {
  if (!owns(el, job)) {
    return;
  }
  if (src) {
    setSRC(el, src);
  }
  job.context.state = state;
  job.context.attemptLock = false;
  clear(el);
  checkAll();
}
function normalizeAttempt(value: unknown) {
  const count = Number(value);
  return Number.isFinite(count) ? Math.max(1, Math.floor(count)) : 3;
}
function attemptLoad(el: LazyHTMLElement, job: Job) {
  if (!owns(el, job) || job.context.attemptLock) {
    return;
  }
  const context = job.context,
    src = context.src;
  if (imageCache.has(src)) {
    finish(el, job, "success", src);
    return;
  }
  context.attemptLock = true;
  context.currentAttempt++;
  if (context.loading) {
    setSRC(el, context.loading);
  }
  const image = new el.ownerDocument.defaultView!.Image();
  context.preloadImage = image;
  const isCurrentImage = () =>
    owns(el, job) && context.preloadImage === image && context.attemptLock;
  const loaded = () => {
    if (!isCurrentImage()) {
      return;
    }
    imageCache.add(src);
    finish(el, job, "success", src);
  };
  const failed = () => {
    if (!isCurrentImage()) {
      return;
    }
    job.cancelImage?.();
    context.attemptLock = false;
    if (context.currentAttempt >= (context.attempt as number)) {
      finish(el, job, "error", context.error ?? "");
    } else {
      attemptLoad(el, job);
    }
  };
  job.cancelImage = () => {
    image.removeEventListener("load", loaded);
    image.removeEventListener("error", failed);
    image.removeAttribute("src");
  };
  image.addEventListener("load", loaded);
  image.addEventListener("error", failed);
  image.src = src;
}
function check(el: LazyHTMLElement) {
  const job = jobs.get(el),
    view = el.ownerDocument.defaultView;
  if (!job || job.queued || !view) {
    return;
  }
  job.queued = true;
  let firstPending = true;
  const firstFrame = view.requestAnimationFrame(() => {
    if (!firstPending || !owns(el, job)) {
      return;
    }
    firstPending = false;
    let secondPending = true;
    const secondFrame = view.requestAnimationFrame(() => {
      if (!secondPending || !owns(el, job)) {
        return;
      }
      secondPending = false;
      job.frame = undefined;
      job.queued = false;
      if (inViewport(el)) {
        attemptLoad(el, job);
      }
    });
    job.frame = { view, id: secondFrame };
  });
  job.frame = { view, id: firstFrame };
}
function checkAll() {
  lazyElements.forEach(check);
}
export interface LazyBinding {
  value: string;
  arg?: "background-image";
}
function signature(el: HTMLElement, binding: LazyBinding) {
  return JSON.stringify([
    binding.value,
    binding.arg,
    el.getAttribute(LAZY_LOADING),
    el.getAttribute(LAZY_ERROR),
    el.getAttribute(LAZY_ATTEMPT),
  ]);
}
function mount(el: LazyHTMLElement, binding: LazyBinding) {
  clear(el);
  const context: LazyContext = {
    src: binding.value,
    arg: binding.arg,
    currentAttempt: 0,
    state: "pending",
    attemptLock: false,
    loading: el.getAttribute(LAZY_LOADING) ?? defaultLazyOptions.loading,
    error: el.getAttribute(LAZY_ERROR) ?? defaultLazyOptions.error,
    attempt: normalizeAttempt(
      el.getAttribute(LAZY_ATTEMPT) ?? defaultLazyOptions.attempt,
    ),
  };
  el._lazy = context;
  defaultLazyOptions.filter?.(context);
  context.attempt = normalizeAttempt(context.attempt);
  const job: Job = {
    context,
    targets: getAllParentScroller(el),
    queued: false,
  };
  jobs.set(el, job);
  signatures.set(el, signature(el, binding));
  setSRC(el, PIXEL);
  lazyElements.add(el);
  job.targets.forEach(retainTarget);
  check(el);
}
export function updateLazy(el: LazyHTMLElement, binding: LazyBinding) {
  if (signatures.get(el) !== signature(el, binding)) {
    mount(el, binding);
  } else {
    check(el);
  }
}
function mergeLazyOptions(options: LazyOptions = {}) {
  for (const key of [
    "events",
    "loading",
    "error",
    "attempt",
    "throttleWait",
  ] as const) {
    if (options[key] !== undefined) {
      Object.assign(defaultLazyOptions, { [key]: options[key] });
    }
  }
  defaultLazyOptions.filter = options.filter;
}

export function unmountLazy(el: LazyHTMLElement) {
  clear(el);
  signatures.delete(el);
}
export function configureLazy(options: LazyOptions = {}) {
  cancelScheduledCheck();
  listenTargets.forEach((registration, target) => unbindEvents(target, registration.events));
  listenTargets.clear();
  mergeLazyOptions(options);
  lazyElements.forEach(el => {
    const job = jobs.get(el)!;
    job.targets = getAllParentScroller(el);
    job.targets.forEach(retainTarget);
  });
}
