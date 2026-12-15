import { readFileSync, writeFileSync } from "node:fs";
const read = (file) => readFileSync(`dist/${file}`, "utf8");
let html = read("index.html").replace(
  /<link rel="stylesheet"[^>]*href="\.\/([^"]+)"[^>]*>/g,
  (_, path) => `<style>${read(path)}</style>`,
);
html = html.replace(
  /<script type="module"[^>]*src="\.\/([^"]+)"[^>]*><\/script>/g,
  (_, path) =>
    `<script type="module">${read(path).replaceAll(/<\/script/gi, "<\\/script")}</script>`,
);
if (html.includes('="./assets/')) throw Error("unexpected external asset");
const licenses = ["phaser/LICENSE.md", "eventemitter3/LICENSE"]
  .map((path) => path + "\n" + readFileSync(`node_modules/${path}`, "utf8"))
  .join("\n\n");
writeFileSync("dist/licenses.txt", licenses);
writeFileSync("dist/猫不加班.html", html + `\n<!--\n${licenses}\n-->`);
