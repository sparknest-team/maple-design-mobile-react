import { createRef } from "react";
import { afterEach, expect, it } from "vitest";
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import { LocaleProvider, type LocaleProviderInstance } from "../index";
import { useI18n } from "../LocaleProvider";

import { Trigger } from "../../trigger";

afterEach(cleanup);

it("uses the nearest registered language and inherits missing keys by scope", () => {
  function Probe() {
    const { language, t } = useI18n();
    return <output>{language}|{t("lang")}|{t("common.close")}</output>;
  }
  const ref = createRef<LocaleProviderInstance>();
  const tree = (registered: boolean) => <LocaleProvider locale="en-US" messages={{"en-US": {"common.close":"Dismiss"}}}>
    <LocaleProvider ref={ref} tag="section" locale="fr" messages={registered ? { fr: { lang: "wrong" } } : {}}>
      <Probe />
    </LocaleProvider>
  </LocaleProvider>;
  const view = render(tree(false));
  expect(ref.current?.tagName).toBe("SECTION");
  expect(screen.getByRole("status").textContent).toBe("en-US|en-US|Dismiss");
  view.rerender(tree(true));
  expect(screen.getByRole("status").textContent).toBe("fr|fr|Dismiss");
});

it("resolves a portalled popup direction from its external anchor and the provider fallback", async () => {
  const host = document.createElement("div");
  const anchor = host.appendChild(document.createElement("button"));
  document.body.append(host);
  try {
    const tree = (dir?: "rtl" | "ltr") => <LocaleProvider dir="rtl">
      <Trigger reference={anchor} dir={dir} defaultOpen popupClass="probe-popup" content="Details" />
    </LocaleProvider>;
    const view = render(tree());
    const panel = document.querySelector<HTMLElement>(".probe-popup")!;
    expect(panel.dir).toBe("rtl");
    host.dir = "ltr";
    await waitFor(() => expect(panel.dir).toBe("ltr"));
    view.rerender(tree("rtl"));
    expect(panel.dir).toBe("rtl");
    host.removeAttribute("dir");
    view.rerender(tree());
    expect(panel.dir).toBe("rtl");
  } finally { host.remove(); }
});
