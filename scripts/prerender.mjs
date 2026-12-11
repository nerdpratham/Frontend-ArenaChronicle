import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";

const dist = new URL("../dist/", import.meta.url);
const homeFile = new URL("index.html", dist);
const rootMarker = '<div id="root"></div>';
let html = await readFile(homeFile, "utf8");

if (!html.includes(rootMarker)) {
  throw new Error("Could not find the root element in the built landing page.");
}

const server = await createServer({
  mode: "production",
  server: { middlewareMode: true, hmr: false, watch: null },
});

try {
  const { default: App } = await server.ssrLoadModule("/src/App.tsx");
  const markup = renderToString(createElement(App));
  html = html.replace(rootMarker, () => `<div id="root">${markup}</div>`);
} finally {
  await server.close();
}

if (process.env.SITE_URL) {
  const site = new URL(process.env.SITE_URL);
  if (site.protocol !== "https:" && site.protocol !== "http:") {
    throw new Error("SITE_URL must be an HTTP or HTTPS origin.");
  }
  const homeUrl = `${site.origin}/`;
  const imageUrl = new URL("Messi.png", homeUrl);
  html = html.replace("</head>", `  <link rel="canonical" href="${homeUrl}" />
    <meta property="og:url" content="${homeUrl}" />
    <meta property="og:image" content="${imageUrl}" />
    <meta property="og:image:alt" content="Lionel Messi in his Barcelona No. 10 shirt" />
  </head>`);
}

await writeFile(homeFile, html);
await mkdir(new URL("login/", dist), { recursive: true });
await copyFile(new URL("login.html", dist), new URL("login/index.html", dist));
