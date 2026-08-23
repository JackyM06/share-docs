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
  assert.match(html, /<title>你还记得曾经的京医通吗？<\/title>/i);
  assert.match(html, /你还记得曾经的/);
  assert.match(html, /<h1>京医通<\/h1>/);
  assert.match(html, /吗？/);
  assert.match(html, /从医院里还在运行的机器说起/);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton/);
});
