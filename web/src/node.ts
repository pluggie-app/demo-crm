import { readFile, readdir } from "node:fs/promises";
import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { buffer } from "node:stream/consumers";
import app from "./app";

/** The files in `public/`, which Cloudflare serves itself on the Worker. */
const TYPES: Readonly<Record<string, string>> = {
  svg: "image/svg+xml",
  jpg: "image/jpeg",
  woff2: "font/woff2",
  txt: "text/plain",
};
const assets = new Set(
  (await readdir("public", { recursive: true })).map((f) => `/${f.replaceAll("\\", "/")}`),
);

/** Node and Bun entry: `npm run dev`. Bridges node:http to the app's fetch handler. */
const port = Number(process.env.PORT ?? "8787");

async function handle(req: IncomingMessage, res: ServerResponse): Promise<void> {
  try {
    const path = (req.url ?? "/").split("?")[0] ?? "/";
    const type = TYPES[path.split(".").at(-1) ?? ""];
    if (type !== undefined && assets.has(path)) {
      res.writeHead(200, { "content-type": type });
      res.end(await readFile(`public${path}`));
      return;
    }
    const headers = new Headers();
    for (const [name, value] of Object.entries(req.headers)) {
      for (const v of [value ?? []].flat()) headers.append(name, v);
    }
    const hasBody = req.method !== "GET" && req.method !== "HEAD";
    const request = new Request(
      new URL(req.url ?? "/", `http://${req.headers.host ?? "localhost"}`),
      {
        method: req.method,
        headers,
        body: hasBody ? await buffer(req) : undefined,
      },
    );
    const response = await app.fetch(request, process.env);
    res.writeHead(response.status, Object.fromEntries(response.headers));
    res.end(Buffer.from(await response.arrayBuffer()));
  } catch (e) {
    console.error(e);
    res.writeHead(500, { "content-type": "application/json" });
    res.end(JSON.stringify({ error: "internal error", code: "E_INTERNAL" }));
  }
}

createServer((req, res) => {
  void handle(req, res);
}).listen(port, () => console.log(`pluggie starter on http://localhost:${port}`));
