import { existsSync, readdirSync, readFileSync } from "node:fs";
import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import Page from "@/app/page";
import { content } from "@/config/content";
import { siteConfig } from "@/config/site";

afterEach(cleanup);

describe("home page", () => {
  it("renders, and every in-page link has a target", () => {
    const { container } = render(<Page />);
    expect(container.textContent).toContain("PhishSlayer");
    const anchors = [...container.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')];
    const missing = anchors
      .map((a) => a.getAttribute("href")!.slice(1))
      .filter((id) => id && !container.querySelector(`[id="${id}"]`));
    expect(missing).toEqual([]);
  });

  it("opens external links safely", () => {
    const { container } = render(<Page />);
    const unsafe = [...container.querySelectorAll<HTMLAnchorElement>('a[target="_blank"]')]
      .filter((a) => !/noopener|noreferrer/.test(a.rel))
      .map((a) => a.href);
    expect(unsafe).toEqual([]);
  });
});

describe("content", () => {
  it("uses https for every project and social link", () => {
    const projects = [content.projects.flagship, ...content.projects.security, ...content.projects.early];
    const links = [...projects.flatMap((p) => ("href" in p ? [p.href] : [])), ...siteConfig.socials.map((s) => s.href), siteConfig.url];
    expect(links.filter((link) => !link.startsWith("https://"))).toEqual([]);
  });

  it("only refers to local images that exist", () => {
    const sources = readdirSync("components").map((f) => readFileSync(`components/${f}`, "utf8")).join("\n");
    const images = [...sources.matchAll(/["'`](\/images\/[^"'`$]+)["'`]/g)].map((m) => m[1]);
    expect(images.length).toBeGreaterThan(0);
    expect(images.filter((image) => !existsSync(`public${image}`))).toEqual([]);
  });
});
