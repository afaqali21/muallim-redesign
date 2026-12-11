/* eslint-disable @typescript-eslint/no-require-imports -- Plesk runs this file with plain Node (CommonJS). */
/**
 * Plesk "Application Startup File": server.js
 *
 * Starts the built site. The real server (.next/standalone/server.js) is created by
 * `npm run build`, which scripts/plesk-deploy.sh runs after every Git deploy, so it is
 * not stored in Git. This file just hands over to it.
 */
const fs = require("node:fs");
const path = require("node:path");

const standalone = path.join(__dirname, ".next", "standalone");
const built = path.join(standalone, "server.js");

if (!fs.existsSync(built)) {
  console.error(
    "The site has not been built yet: " + built + " is missing.\n" +
      "In Plesk → Git, deploy the repository with the additional deployment action\n" +
      "`bash scripts/plesk-deploy.sh`, then click Restart App in Node.js.",
  );
  process.exit(1);
}

// The standalone server only serves CSS/JS and images from its own folder, and
// `next build` does not put them there. Copy them on every start, so the site
// works however the build was run (deploy script, Plesk "Run script", by hand).
for (const [from, to] of [
  [path.join(__dirname, "public"), path.join(standalone, "public")],
  [path.join(__dirname, ".next", "static"), path.join(standalone, ".next", "static")],
]) {
  try {
    if (fs.existsSync(from)) fs.cpSync(from, to, { recursive: true, force: true });
    else console.error("Missing " + from + ": run `npm run build` first.");
  } catch (err) {
    console.error("Could not copy " + from + " to " + to + ":", err);
  }
}

require(built);
