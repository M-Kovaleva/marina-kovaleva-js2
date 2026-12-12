/* Tests for Home.js - View template */
import { describe, it, expect, beforeEach } from "@jest/globals";
import Home from "../views/Home.js";

/**
 * Renders the Home view into a detached container,
 * so tests can query real elements instead of matching strings.
 * @returns {Promise<HTMLDivElement>} Container with the view markup
 */
async function renderHome() {
  const container = document.createElement("div");
  container.innerHTML = await new Home({}).getHtml();
  return container;
}

describe("Home.js - Feed View", () => {
  let view;

  beforeEach(async () => {
    view = await renderHome();
  });

  // constructor() Tests

  describe("constructor()", () => {
    it("should set correct page title", () => {
      document.title = "";
      new Home({});
      expect(document.title).toBe("Feed - Social media application");
    });

    it("should keep params from AbstractView", () => {
      const home = new Home({ id: "123" });
      expect(home.params.id).toBe("123");
    });
  });

  // getHtml() Tests

  describe("getHtml()", () => {
    it("should return a promise with a non-empty HTML string", async () => {
      const htmlPromise = new Home({}).getHtml();
      expect(htmlPromise).toBeInstanceOf(Promise);

      const html = await htmlPromise;
      expect(typeof html).toBe("string");
      expect(html.length).toBeGreaterThan(0);
    });

    it("should return the same HTML on multiple calls", async () => {
      const home = new Home({});
      expect(await home.getHtml()).toBe(await home.getHtml());
    });

    it("should not contain any script tags", () => {
      expect(view.querySelector("script")).toBeNull();
    });
  });

  // Feed section

  describe("Feed section", () => {
    it("should have a labelled section for the posts feed", () => {
      const section = view.querySelector('section[aria-label="Posts feed"]');
      expect(section).not.toBeNull();
    });

    it("should have an empty feed container", () => {
      const feed = view.querySelector("#feed");
      expect(feed).not.toBeNull();
      expect(feed.children).toHaveLength(0);
    });
  });

  // Search form

  describe("Search form", () => {
    it("should have a search form", () => {
      const form = view.querySelector("form#search-form");
      expect(form).not.toBeNull();
    });

    it("should have a search input with name and placeholder", () => {
      const input = view.querySelector("#search-form input");
      expect(input.type).toBe("search");
      expect(input.name).toBe("search");
      expect(input.placeholder).toBe("Search posts...");
    });

    it("should have a submit button with an accessible name", () => {
      const button = view.querySelector('#search-form button[type="submit"]');
      expect(button).not.toBeNull();
      expect(button.getAttribute("aria-label")).toBe("Search");
    });

    it("should hide search info by default", () => {
      const searchInfo = view.querySelector("#search-info");
      expect(searchInfo.classList.contains("hidden")).toBe(true);
    });
  });

  // Loading state

  describe("Loading state", () => {
    it("should show the loading message while posts load", () => {
      const loading = view.querySelector("#feed-loading");
      expect(loading).not.toBeNull();
      expect(loading.textContent).toContain("Loading posts...");
    });
  });

  // Pagination

  describe("Pagination", () => {
    it("should have previous and next buttons with accessible names", () => {
      const prev = view.querySelector("#prev-page-btn");
      const next = view.querySelector("#next-page-btn");
      expect(prev.getAttribute("aria-label")).toBe("Previous page");
      expect(next.getAttribute("aria-label")).toBe("Next page");
    });

    it("should start on page 1", () => {
      const pageInfo = view.querySelector("#page-info");
      expect(pageInfo.textContent.trim()).toBe("Page 1");
    });

    it("should place buttons and page info in the right order", () => {
      const ids = [
        ...view.querySelectorAll('[aria-label="Pagination"] [id]'),
      ].map((element) => element.id);
      expect(ids).toEqual(["prev-page-btn", "page-info", "next-page-btn"]);
    });
  });

  // Page structure

  describe("Page structure", () => {
    it("should show search, info, loading, feed and pagination in this order", () => {
      const order = [
        "#search-form",
        "#search-info",
        "#feed-loading",
        "#feed",
        '[aria-label="Pagination"]',
      ].map((selector) => view.querySelector(selector));

      order.slice(1).forEach((element, index) => {
        const previous = order[index];
        const position = previous.compareDocumentPosition(element);
        expect(position & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
      });
    });
  });
});
