import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";

// Give each public route an entry point on static hosts without SPA rewrites.
for (const route of ["portafolio", "portafolio/explorar"]) {
  await mkdir(`dist/${route}`, { recursive: true });
  const html = await readFile("dist/index.html", "utf8");
  await writeFile(`dist/${route}/index.html`, html.replace("<head>", '<head>\n    <meta name="robots" content="noindex, nofollow" />'));
}
await copyFile("dist/index.html", "dist/404.html");
