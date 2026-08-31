import assert from "node:assert/strict";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the Jingyitong slide deck", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>我为什么还能在医院看到已经停运的京医通？<\/title>/i);
  assert.match(html, /我为什么还能在医院看到/);
  assert.match(html, /已经停运的京医通？/);
  assert.match(html, /医院内排列的京医通终端/);
  assert.match(html, /马骏撑了七年的创业故事/);
  assert.match(html, /01<!-- --> \/ <!-- -->19/);
  assert.doesNotMatch(html, /你还记得曾经的|周例会/);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton/);
});
