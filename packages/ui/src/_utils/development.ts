declare const process: { env: { NODE_ENV?: string } };

// Bundlers replace this expression. Native browser modules have no Node environment.
function detectDevelopment(): boolean {
  try {
    return process.env.NODE_ENV !== "production";
  } catch {
    return false;
  }
}

export const isDevelopment = /* @__PURE__ */ detectDevelopment();
