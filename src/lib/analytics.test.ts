import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { denyAnalyticsConsent, grantAnalyticsConsent } from "./analytics";

const added: { id: string }[] = [];

beforeEach(() => {
  added.length = 0;
  vi.stubGlobal("window", {
    location: { hostname: "x", pathname: "/", search: "", href: "https://x/" },
  });
  vi.stubGlobal("document", {
    title: "t",
    cookie: "",
    getElementById: (id: string) => added.find((e) => e.id === id) ?? null,
    createElement: () => ({}),
    head: { appendChild: (e: { id: string }) => added.push(e) },
  });
});
afterEach(() => vi.unstubAllGlobals());

it("does not load Google Analytics when the visitor refuses", () => {
  denyAnalyticsConsent();
  expect(added).toHaveLength(0);
  expect(window.dataLayer).toBeUndefined();
});

it("queues commands as `arguments` objects, the only form Google reads", () => {
  grantAnalyticsConsent();
  expect(added).toHaveLength(1);
  const types = window.dataLayer.map((c) => Object.prototype.toString.call(c));
  expect(new Set(types)).toEqual(new Set(["[object Arguments]"]));
  const events = window.dataLayer.map((c) => Array.from(c as ArrayLike<unknown>));
  expect(events.filter((e) => e[1] === "page_view")).toHaveLength(1);
});
