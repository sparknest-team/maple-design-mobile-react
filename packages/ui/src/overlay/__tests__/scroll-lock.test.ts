import { describe, expect, it } from "vitest";
import { acquireScrollLock } from "../scroll-lock";

describe("acquireScrollLock sticky viewport preservation", () => {
  it("delegates body locks on viewport-scrolling pages to documentElement without mutating body overflow", () => {
    const root = document.documentElement;
    const body = document.body;
    const rootStyle = root.style.cssText;
    const bodyStyle = body.style.cssText;
    root.style.cssText = "";
    body.style.cssText = "";
    const release = acquireScrollLock(body, { className: "mp--lock", reserveScrollBar: true });
    try {
      expect(root.style.overflow).toBe("hidden");
      expect(root.classList.contains("mp--lock")).toBe(true);
      expect(body.style.overflow).toBe("");
      expect(body.classList.contains("mp--lock")).toBe(false);
    } finally {
      release();
      expect(root.classList.contains("mp--lock")).toBe(false);
      root.style.cssText = rootStyle;
      body.style.cssText = bodyStyle;
    }
  });

  it("resets viewport-propagated body overflow while root is hidden and restores it on release", () => {
    const root = document.documentElement;
    const body = document.body;
    const rootStyle = root.style.cssText;
    const bodyStyle = body.style.cssText;
    root.style.cssText = "";
    body.style.cssText = "";
    body.style.setProperty("overflow-x", "hidden");
    const release = acquireScrollLock(body);
    try {
      expect(root.style.overflow).toBe("hidden");
      expect(body.style.overflow).toBe("visible");
      expect(body.style.getPropertyPriority("overflow")).toBe("important");
    } finally {
      release();
    }
    expect(body.style.overflow).toBe("");
    expect(body.style.overflowX).toBe("hidden");
    root.style.cssText = rootStyle;
    body.style.cssText = bodyStyle;
  });

  it("locks body directly when root already hides overflow and body is its own scroll container", () => {
    const root = document.documentElement;
    const body = document.body;
    const rootStyle = root.style.cssText;
    const bodyStyle = body.style.cssText;
    root.style.cssText = "overflow: hidden;";
    body.style.cssText = "overflow-y: auto;";
    const release = acquireScrollLock(body, { className: "mp--lock" });
    try {
      expect(root.style.overflow).toBe("hidden");
      expect(body.style.overflow).toBe("hidden");
      expect(body.classList.contains("mp--lock")).toBe(true);
    } finally {
      release();
    }
    expect(body.classList.contains("mp--lock")).toBe(false);
    expect(body.style.overflowY).toBe("auto");
    expect(root.style.overflow).toBe("hidden");
    root.style.cssText = rootStyle;
    body.style.cssText = bodyStyle;
  });
});
