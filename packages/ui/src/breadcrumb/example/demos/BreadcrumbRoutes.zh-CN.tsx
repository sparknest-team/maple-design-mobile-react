import type { MouseEvent } from "react";
const routes = [
  { path: "/", label: "Home" },
  { path: "/channel", label: "Channel" },
  { path: "/news", label: "News" },
];
function routeHref(label: string) {
  if (typeof window === "undefined")
    return "?breadcrumb=" + encodeURIComponent(label.toLowerCase());
  const url = new URL(window.location.href);
  url.searchParams.set("breadcrumb", label.toLowerCase());
  return url.pathname + url.search + url.hash;
}
function onNavigate(event: MouseEvent<HTMLAnchorElement>) {
  if (
    event.button !== 0 ||
    event.altKey ||
    event.ctrlKey ||
    event.metaKey ||
    event.shiftKey
  )
    return;
  event.preventDefault();
  window.history.pushState(null, "", event.currentTarget.href);
}

export default function BreadcrumbRoutes() {
  return (
    <MpSpace direction="column">
      <MpBreadcrumb
        routes={routes}
        onClick={(event) => {
          event.preventDefault();
        }}
      />
      <MpBreadcrumb
        routes={routes}
        itemRender={({ route, routes, paths }) =>
          route === routes[routes.length - 1] ? (
            <span>{route.label}</span>
          ) : (
            <MpLink
              href={paths.join("/")}
              onClick={(event) => event.preventDefault()}
            >
              {route.label}
            </MpLink>
          )
        }
      />
      <MpBreadcrumb
        routes={routes}
        itemRender={({ route, routes }) =>
          route === routes[routes.length - 1] ? (
            <span>{route.label}</span>
          ) : (
            <MpLink href={routeHref(route.label)} onClick={onNavigate}>
              {route.label}
            </MpLink>
          )
        }
      />
    </MpSpace>
  );
}
