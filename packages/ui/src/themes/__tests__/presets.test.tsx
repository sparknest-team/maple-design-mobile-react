import { expect, it } from "vitest";
import Themes from "../index";

it("exposes each brand in both color schemes", () => {
  for (const brand of ["default", "maple", "alps", "firefly"] as const) {
    expect(Themes[brand].light["--mp-color-scheme"]).toBe("light");
    expect(Themes[brand].dark["--mp-color-scheme"]).toBe("dark");
  }
  expect(Themes.alps.dark["--mp-color-primary"]).not.toBe(Themes.firefly.dark["--mp-color-primary"]);
});
