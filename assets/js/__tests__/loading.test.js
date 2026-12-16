const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const test = require("node:test");
const { runInNewContext } = require("node:vm");

function runScript(filename, globals) {
  runInNewContext(readFileSync(join(__dirname, "..", filename), "utf8"), globals, { filename });
}

test("the background downloads only on eligible desktops and pauses when hidden", () => {
  const desktop = Object.assign(new EventTarget(), { matches: false });
  const connection = Object.assign(new EventTarget(), { saveData: false });
  const video = {
    dataset: { src: "/background.mp4" },
    paused: true,
    hasAttribute: (name) => name in video,
    removeAttribute: (name) => delete video[name],
    load: () => video.pause(),
    pause: () => (video.paused = true),
    async play() {
      video.paused = false;
    },
  };
  const document = Object.assign(new EventTarget(), { hidden: false, querySelector: () => video });
  runScript("home-background.js", { window: { matchMedia: () => desktop }, navigator: { connection }, document });
  assert.equal(video.src, undefined);

  connection.saveData = true;
  desktop.matches = true;
  desktop.dispatchEvent(new Event("change"));
  assert.equal(video.src, undefined);

  connection.saveData = false;
  connection.dispatchEvent(new Event("change"));
  assert.equal(video.src, "/background.mp4");
  assert.equal(video.paused, false);

  document.hidden = true;
  document.dispatchEvent(new Event("visibilitychange"));
  assert.equal(video.paused, true);
  assert.equal(video.src, "/background.mp4");

  document.hidden = false;
  document.dispatchEvent(new Event("visibilitychange"));
  assert.equal(video.paused, false);

  desktop.matches = false;
  desktop.dispatchEvent(new Event("change"));
  assert.equal(video.src, undefined);
  assert.equal(video.paused, true);
});

test("repository metadata waits until the card approaches the viewport", async () => {
  const card = { dataset: { repo: "someone/project" } };
  const requests = [];
  let notify;
  let observed;
  class IntersectionObserver {
    constructor(callback) {
      notify = callback;
    }
    observe(target) {
      observed = target;
    }
    unobserve(target) {
      assert.equal(observed, target);
      observed = null;
    }
  }

  runScript("featured-repo.js", {
    IntersectionObserver,
    document: { querySelectorAll: () => [card] },
    async fetch(url) {
      requests.push(url);
      return { ok: true, json: async () => ({ name: "project" }) };
    },
  });
  assert.equal(observed, card);
  notify([{ target: card, isIntersecting: false }]);
  assert.deepEqual(requests, []);
  notify([{ target: card, isIntersecting: true }]);
  assert.equal(observed, null);
  await new Promise(setImmediate);
  assert.deepEqual(requests, ["https://api.github.com/repos/someone/project"]);
  assert.equal(card.dataset.state, "ready");
});

test("without IntersectionObserver a failed request leaves the original repository link usable", async () => {
  const metadata = { textContent: "" };
  const card = { innerHTML: "<a>project</a>", dataset: { repo: "someone/project" }, querySelector: () => metadata };
  runScript("featured-repo.js", { document: { querySelectorAll: () => [card] }, fetch: async () => ({ ok: false, status: 503 }) });
  await new Promise(setImmediate);
  assert.equal(card.dataset.state, "fallback");
  assert.match(metadata.textContent, /unavailable/);
  assert.equal(card.innerHTML, "<a>project</a>");
});
