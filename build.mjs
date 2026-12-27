import { build } from "esbuild";
import { rmSync, mkdirSync, copyFileSync } from "node:fs";

rmSync("dist", { recursive: true, force: true });
mkdirSync("dist");

await build({
  entryPoints: ["src/app.js", "src/style.css"],
  outdir: "dist",
  bundle: true,
  minify: true,
});
copyFileSync("src/index.html", "dist/index.html");
console.log("Build xong: thu muc dist/");
