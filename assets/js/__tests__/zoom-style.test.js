const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { runInNewContext } = require("node:vm");

test("zoom uses the current viewport and gives paper previews the full phone width", () => {
  const window = { innerWidth: 390 };
  let open;
  const zoom = {
    on(event, handler) {
      assert.equal(event, "open");
      open = handler;
    },
    update(options) {
      this.margin = options.margin;
    },
  };
  runInNewContext(fs.readFileSync(path.join(__dirname, "../zoom.js"), "utf8"), {
    window,
    document: { documentElement: {} },
    mediumZoom: () => zoom,
    getComputedStyle: () => ({ getPropertyValue: () => "#ffffff" }),
  });

  const preview = { matches: (selector) => selector === ".preview" };
  open({ target: preview, detail: { zoom } });
  assert.equal(zoom.margin, 0);
  open({ target: { matches: () => false }, detail: { zoom } });
  assert.equal(zoom.margin, 24);
  window.innerWidth = 768;
  open({ target: preview, detail: { zoom } });
  assert.equal(zoom.margin, 96);
});

test("production CSS keeps medium zoom runtime classes", () => {
  const purgeConfig = require(path.resolve("purgecss.config.js"));
  const isSafelisted = (className) => purgeConfig.safelist.some((entry) => (entry instanceof RegExp ? entry.test(className) : entry === className));

  assert.equal(isSafelisted("medium-zoom-overlay"), true);
  assert.equal(isSafelisted("medium-zoom-image--opened"), true);
});
