export type SkipIframeOption = boolean | string | ((target: Window) => boolean);

export interface TouchEmulatorOptions {
  /**
   * Window host to attach mouse-to-touch emulation listeners to.
   * @default globalThis.window
   */
  target?: Window;
  /**
   * Force mouse-to-touch emulation even on native touch or mobile-emulated environments
   * and ignore iframe / container opt-outs.
   * @default false
   */
  force?: boolean;
  /**
   * Skip touch emulation inside iframes:
   * - `true`: skip inside any iframe (`window.self !== window.top` or `window.frameElement`)
   * - `string`: skip when same-origin `window.frameElement` matches the CSS selector (e.g. `'#mobile'`)
   * - `(target) => boolean`: custom predicate returning `true` to skip
   * @default false
   */
  skipIframe?: SkipIframeOption;
  /**
   * Automatically pause/resume mouse-to-touch emulation when browser DevTools
   * toggles mobile touch simulation without requiring a page reload.
   * @default true
   */
  autoAdapt?: boolean;
}

export function resolveHostWindow(target?: Window): Window;
export function isMobileEnvironment(target?: Window): boolean;
export function isInIframe(target?: Window, matcher?: SkipIframeOption): boolean;
export function shouldEmulateTouch(options?: TouchEmulatorOptions): boolean;
export function installTouchEmulator(options?: TouchEmulatorOptions): () => void;
export function installAutoTouchEmulator(options?: TouchEmulatorOptions): () => void;
export function uninstallTouchEmulator(target?: Window): void;
export function isTouchEmulatorInstalled(target?: Window): boolean;
