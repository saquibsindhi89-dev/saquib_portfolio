// Runs automatically before dev/build. Figma links expire 7 days after 26 Dec 2026.
import { mkdir, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";

const base = "https://www.figma.com/api/mcp/asset/7c4b8462-d2f7-4456-8ba7-da0c85f89f0b";
const files = {
  "ada-app-store.png": "93b57cf0715b5549.png",
  "ada-play.png": "9f1c830fa81f77c6.png",
  "duncan.png": "14d0b40d1a8c2c9f.png",
  "a2z.png": "3bc9a4929a3cdb52.png",
};
const icon = (id) => `https://play-lh.googleusercontent.com/${id}=w240-h480`;
const urls = Object.fromEntries(Object.entries(files).map(([name, id]) => [name, `${base}/${id}`]));
urls["truebuymart.png"] = icon("qv4ILrnQeQlZyRN36hh_Cbus5ZThYd0fOfWFq6aHvXn8lsRuRagKTx9xcSXQt4Go56bpohyYoaZZ-AL70cESUVU");
urls["sydney-mh.png"] = icon("0fTDQZuras9KtBWlOjfgjitvYjq66cMdKqo0TpDTslxwJS1l7ncPrQiYmirZ6PWWob4T2-ISFa3Nvv_LOrLatA");

await mkdir("public/assets", { recursive: true });
for (const [name, url] of Object.entries(urls)) {
  const path = `public/assets/${name}`;
  if (existsSync(path)) continue;
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    await writeFile(path, Buffer.from(await res.arrayBuffer()));
    console.log("saved", name);
  } catch (err) {
    console.warn(`Could not download ${name} (${err.message}). Save it manually to ${path}`);
  }
}
