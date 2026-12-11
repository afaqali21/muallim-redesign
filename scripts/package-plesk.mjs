/**
 * Builds the site and packs it into one zip for a Plesk Node.js app.
 *
 *   npm run package:plesk
 *
 * Output: plesk-build/muallim-site-YYYY-MM-DD.zip containing server.js, .next/,
 * public/ and node_modules/. Extract it into the app folder on the server and set
 * the Application Startup File to server.js.
 */
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, rmSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const standalone = path.join(root, ".next", "standalone");
const outDir = path.join(root, "plesk-build");

console.log("1/3  Building the site…");
execFileSync(process.execPath, [path.join(root, "node_modules", "next", "dist", "bin", "next"), "build"], {
  cwd: root,
  stdio: "inherit",
});
if (!existsSync(path.join(standalone, "server.js"))) {
  throw new Error("Build finished but .next/standalone/server.js is missing. Is output: \"standalone\" set?");
}

console.log("2/3  Copying public/ and .next/static/ into the standalone folder…");
cpSync(path.join(root, "public"), path.join(standalone, "public"), { recursive: true });
cpSync(path.join(root, ".next", "static"), path.join(standalone, ".next", "static"), { recursive: true });

console.log("3/3  Zipping…");
mkdirSync(outDir, { recursive: true });
const date = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/London" }).format(new Date());
const zip = path.join(outDir, `muallim-site-${date}.zip`);
rmSync(zip, { force: true });
// Windows' built-in tar writes standard zips with "/" separators, which Plesk extracts
// correctly (PowerShell's Compress-Archive uses "\" and breaks folders on Linux).
const tar = process.platform === "win32" ? path.join(process.env.SystemRoot ?? "C:\\Windows", "System32", "tar.exe") : "zip";
if (process.platform === "win32") {
  execFileSync(tar, ["-a", "-c", "-f", zip, "-C", standalone, "."], { stdio: "inherit" });
} else {
  execFileSync("zip", ["-qr", zip, "."], { cwd: standalone, stdio: "inherit" });
}

const mb = (statSync(zip).size / 1024 / 1024).toFixed(1);
console.log(`\nDone: ${path.relative(root, zip)} (${mb} MB)`);
