// On Render static sites, put the prerendered site files into dist/ (Render's publish folder).
import { cpSync, existsSync, rmSync, renameSync, readdirSync, readFileSync, writeFileSync, statSync } from "node:fs";
import { join } from "node:path";
// Photos and logos live on Lovable's file hosting; point Render's copy at the full address.
const ASSET_ORIGIN = "https://kenneth-portfolio-studio.lovable.app";
function rewrite(dir) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) rewrite(p);
    else if (/\.(html|js|mjs|css|json)$/.test(f)) {
      const s = readFileSync(p, "utf8");
      const out = s.replace(/(["'(`])\/__l5e\/assets-v1\//g, `$1${ASSET_ORIGIN}/__l5e/assets-v1/`);
      if (out !== s) writeFileSync(p, out);
    }
  }
}
if (process.env['RENDER']) {
  if (existsSync(".output/public")) {
    rmSync("dist", { recursive: true, force: true });
    cpSync(".output/public", "dist", { recursive: true });
  } else if (existsSync("dist/client")) {
    renameSync("dist/client", ".render-public");
    rmSync("dist", { recursive: true, force: true });
    renameSync(".render-public", "dist");
  }
  if (existsSync("dist")) rewrite("dist");
  console.log("Render: static site ready in dist/, index.html:", existsSync("dist/index.html"));
}
